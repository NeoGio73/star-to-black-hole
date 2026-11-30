var Gh=0,zc=1,Wh=2;var ja=1,$h=2,ea=3,Ws=0,$t=1,Mn=2,Ln=0,ta=1,Wn=2,Vc=3,Hc=4,qh=5;var fi=100,Zh=101,Xh=102,Yh=103,Jh=104,Kh=200,jh=201,Qh=202,ed=203,Gc=204,Wc=205,td=206,nd=207,sd=208,id=209,ad=210,rd=211,od=212,ld=213,cd=214,mo=0,go=1,vo=2,$i=3,yo=4,_o=5,xo=6,bo=7,$c=0,ud=1,hd=2,$n=0,Qa=1,er=2,tr=3,mi=4,nr=5,sr=6,ir=7;var qc=300,$s=301,gi=302,qo=303,Zo=304,ar=306,So=1e3,Qn=1001,Mo=1002,Ht=1003,dd=1004;var rr=1005;var Wt=1006,Xo=1007;var qs=1008;var wn=1009,Zc=1010,Xc=1011,na=1012,Yo=1013,qn=1014,Zn=1015,kt=1016,Jo=1017,Ko=1018,sa=1020,Yc=35902,Jc=35899,Kc=1021,jc=1022,Nn=1023,ts=1026,Zs=1027,Qc=1028,jo=1029,Xs=1030,Qo=1031;var el=1033,or=33776,lr=33777,cr=33778,ur=33779,tl=35840,nl=35841,sl=35842,il=35843,al=36196,rl=37492,ol=37496,ll=37488,cl=37489,hr=37490,ul=37491,hl=37808,dl=37809,pl=37810,fl=37811,ml=37812,gl=37813,vl=37814,yl=37815,_l=37816,xl=37817,bl=37818,Sl=37819,Ml=37820,wl=37821,Tl=36492,Al=36494,El=36495,Cl=36283,Rl=36284,dr=36285,Il=36286;var Da=2300,wo=2301,po=2302,Nc=2303,Dc=2400,Uc=2401,kc=2402;var pd=3200;var eu=0,fd=1,xs="",hn="srgb",Ua="srgb-linear",ka="linear",st="srgb";var fo=7680;var md=519,gd=512,vd=513,yd=514,Pl=515,_d=516,xd=517,Ll=518,bd=519,Sd=35044;var tu="300 es",Gn=2e3,Fa=2001;function Vf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Md(){let n=Oa("canvas");return n.style.display="block",n}var bh={},qi=null;function nu(...n){let e="THREE."+n.shift();qi?qi("log",e,...n):console.log(e,...n)}function wd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=wd(n);let e="THREE."+n.shift();if(qi)qi("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=wd(n);let e="THREE."+n.shift();if(qi)qi("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function di(...n){let e=n.join(" ");e in bh||(bh[e]=!0,He(...n))}function Td(n,e,t){return new Promise(function(s,i){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:s()}}setTimeout(a,t)})}var Ad={[mo]:go,[vo]:xo,[yo]:bo,[$i]:_o,[go]:mo,[xo]:vo,[bo]:yo,[_o]:$i},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let i=s[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let i=s.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,La=Math.PI/180,Zi=180/Math.PI;function ia(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function su(n,e){return(n%e+e)%e}function Gf(n,e,t,s,i){return s+(n-e)*(i-s)/(t-e)}function Wf(n,e,t){return n!==e?(t-n)/(e-n):0}function Na(n,e,t){return(1-t)*n+t*e}function $f(n,e,t,s){return Na(n,e,1-Math.exp(-t*s))}function qf(n,e=1){return e-Math.abs(su(n,e*2)-e)}function Zf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jf(n,e){return n+Math.random()*(e-n)}function Kf(n){return n*(.5-Math.random())}function jf(n){n!==void 0&&(Sh=n);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(n){return n*La}function em(n){return n*Zi}function tm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n,e,t,s,i){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+s)/2),h=r((e+s)/2),d=a((e-s)/2),u=r((e-s)/2),p=a((s-e)/2),v=r((s-e)/2);switch(i){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*p,o*h,o*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Xn={DEG2RAD:La,RAD2DEG:Zi,generateUUID:ia,clamp:Qe,euclideanModulo:su,mapLinear:Gf,inverseLerp:Wf,lerp:Na,damp:$f,pingpong:qf,smoothstep:Zf,smootherstep:Xf,randInt:Yf,randFloat:Jf,randFloatSpread:Kf,seededRandom:jf,degToRad:Qf,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:sm,setQuaternionFromProperEuler:im,normalize:un,denormalize:Gi},lu=class lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,i=e.elements;return this.x=i[0]*t+i[3]*s+i[6],this.y=i[1]*t+i[4]*s+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Qe(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Qe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*s-r*i+e.x,this.y=a*i+r*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var Oe=lu,ss=class{constructor(e=0,t=0,s=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=i}static slerpFlat(e,t,s,i,a,r,o){let l=s[i+0],c=s[i+1],h=s[i+2],d=s[i+3],u=a[r+0],p=a[r+1],v=a[r+2],_=a[r+3];if(d!==_||l!==u||c!==p||h!==v){let f=l*u+c*p+h*v+d*_;f<0&&(u=-u,p=-p,v=-v,_=-_,f=-f);let m=1-o;if(f<.9995){let T=Math.acos(f),E=Math.sin(T);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+v*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+v*o,d=d*m+_*o;let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,s,i,a,r){let o=s[i],l=s[i+1],c=s[i+2],h=s[i+3],d=a[r],u=a[r+1],p=a[r+2],v=a[r+3];return e[t]=o*v+h*d+l*p-c*u,e[t+1]=l*v+h*u+c*d-o*p,e[t+2]=c*v+h*p+o*u-l*d,e[t+3]=h*v-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,i){return this._x=e,this._y=t,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(s/2),h=o(i/2),d=o(a/2),u=l(s/2),p=l(i/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"YXZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"ZXY":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"ZYX":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"YZX":this._x=u*h*d+c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d-u*p*v;break;case"XZY":this._x=u*h*d-c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d+u*p*v;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,i=Math.sin(s);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=s+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(s>o&&s>d){let p=2*Math.sqrt(1+s-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-s-d);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-s-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let i=Math.min(1,t/s);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=s*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-s*c,this._z=a*h+r*c+s*l-i*o,this._w=r*h-s*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(s=-s,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+s*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+s*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cu=class cu{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6]*i,this.y=a[1]*t+a[4]*s+a[7]*i,this.z=a[2]*t+a[5]*s+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*s+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*s+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*s+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*s+a[10]*i+a[14])*r,this}applyQuaternion(e){let t=this.x,s=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*s),h=2*(o*t-a*i),d=2*(a*s-r*t);return this.x=t+l*c+r*d-o*h,this.y=s+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*s+a[8]*i,this.y=a[1]*t+a[5]*s+a[9]*i,this.z=a[2]*t+a[6]*s+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Qe(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-s*l,this.z=s*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Qe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return t*t+s*s+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let i=Math.sin(t)*e;return this.x=i*Math.sin(s),this.y=Math.cos(t)*e,this.z=i*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cu.prototype.isVector3=!0;var H=cu,pc=new H,Mh=new ss,uu=class uu{constructor(e,t,s,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,o,l,c)}set(e,t,s,i,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],o=s[3],l=s[6],c=s[1],h=s[4],d=s[7],u=s[2],p=s[5],v=s[8],_=i[0],f=i[3],m=i[6],T=i[1],E=i[4],x=i[7],b=i[2],S=i[5],w=i[8];return a[0]=r*_+o*T+l*b,a[3]=r*f+o*E+l*S,a[6]=r*m+o*x+l*w,a[1]=c*_+h*T+d*b,a[4]=c*f+h*E+d*S,a[7]=c*m+h*x+d*w,a[2]=u*_+p*T+v*b,a[5]=u*f+p*E+v*S,a[8]=u*m+p*x+v*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-s*a*h+s*o*l+i*a*c-i*r*l}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*a,p=c*a-r*l,v=t*d+s*u+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=d*_,e[1]=(i*c-h*s)*_,e[2]=(o*s-i*r)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*a-o*t)*_,e[6]=p*_,e[7]=(s*l-c*t)*_,e[8]=(r*t-s*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,i,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(s*l,s*c,-s*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<9;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uu.prototype.isMatrix3=!0;var qe=uu,fc=new qe,wh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===st&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===st&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xs?ka:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return di("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return di("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[Ua]:{primaries:e,whitePoint:s,transfer:ka,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:s,transfer:st,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Je=am();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ii,To=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Ii===void 0&&(Ii=Oa("canvas")),Ii.width=e.width,Ii.height=e.height;let i=Ii.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),s=Ii}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let i=s.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=gs(a[r]/255)*255;return s.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(gs(t[s]/255)*255):t[s]=gs(t[s]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,Xi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(mc(i[r].image)):a.push(mc(i[r]))}else a=mc(i);s.url=a}return t||(e.images[this.uuid]=s),s}};function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?To.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var om=0,gc=new H,fn=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,s=Qn,i=Qn,a=Wt,r=qs,o=Nn,l=wn,c=n.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ia(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=qc;fn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(e=0,t=0,s=0,i=1){this.x=e,this.y=t,this.z=s,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*s+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*s+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*s+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*s+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,i,a,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],v=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(v+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(p+1)/2,b=(m+1)/2,S=(h+u)/4,w=(d+_)/4,g=(v+f)/4;return E>x&&E>b?E<.01?(s=0,i=.707106781,a=.707106781):(s=Math.sqrt(E),i=S/s,a=w/s):x>b?x<.01?(s=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),s=S/i,a=g/i):b<.01?(s=.707106781,i=.707106781,a=0):(a=Math.sqrt(b),s=w/a,i=g/a),this.set(s,i,a,t),this}let T=Math.sqrt((f-v)*(f-v)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(f-v)/T,this.y=(d-_)/T,this.z=(u-h)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Qe(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var St=hu,Ao=class extends ns{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:s.depth},a=new fn(i),r=s.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=s,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends Ao{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},Ba=class extends fn{constructor(e=null,t=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends fn{constructor(e=null,t=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $o=class $o{constructor(e,t,s,i,a,r,o,l,c,h,d,u,p,v,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,o,l,c,h,d,u,p,v,_,f)}set(e,t,s,i,a,r,o,l,c,h,d,u,p,v,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=s,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=v,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,i=1/Pi.setFromMatrixColumn(e,0).length(),a=1/Pi.setFromMatrixColumn(e,1).length(),r=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=s[0]*i,t[1]=s[1]*i,t[2]=s[2]*i,t[3]=0,t[4]=s[4]*a,t[5]=s[5]*a,t[6]=s[6]*a,t[7]=0,t[8]=s[8]*r,t[9]=s[9]*r,t[10]=s[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,i=e.y,a=e.z,r=Math.cos(s),o=Math.sin(s),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=r*h,p=r*d,v=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+v*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=v+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,v=c*h,_=c*d;t[0]=u+_*o,t[4]=v*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-v,t[6]=_+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,v=c*h,_=c*d;t[0]=u-_*o,t[4]=-r*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=r*h,t[9]=_-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,v=o*h,_=o*d;t[0]=l*h,t[4]=v*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,v=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=v*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+v,t[10]=u-_*d}else if(e.order==="XZY"){let u=r*l,p=r*c,v=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=r*h,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,cm)}lookAt(e,t,s){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ps.crossVectors(s,_n),Ps.lengthSq()===0&&(Math.abs(s.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ps.crossVectors(s,_n)),Ps.normalize(),$r.crossVectors(_n,Ps),i[0]=Ps.x,i[4]=$r.x,i[8]=_n.x,i[1]=Ps.y,i[5]=$r.y,i[9]=_n.y,i[2]=Ps.z,i[6]=$r.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],o=s[4],l=s[8],c=s[12],h=s[1],d=s[5],u=s[9],p=s[13],v=s[2],_=s[6],f=s[10],m=s[14],T=s[3],E=s[7],x=s[11],b=s[15],S=i[0],w=i[4],g=i[8],A=i[12],I=i[1],R=i[5],P=i[9],V=i[13],L=i[2],O=i[6],j=i[10],K=i[14],N=i[3],F=i[7],q=i[11],$=i[15];return a[0]=r*S+o*I+l*L+c*N,a[4]=r*w+o*R+l*O+c*F,a[8]=r*g+o*P+l*j+c*q,a[12]=r*A+o*V+l*K+c*$,a[1]=h*S+d*I+u*L+p*N,a[5]=h*w+d*R+u*O+p*F,a[9]=h*g+d*P+u*j+p*q,a[13]=h*A+d*V+u*K+p*$,a[2]=v*S+_*I+f*L+m*N,a[6]=v*w+_*R+f*O+m*F,a[10]=v*g+_*P+f*j+m*q,a[14]=v*A+_*V+f*K+m*$,a[3]=T*S+E*I+x*L+b*N,a[7]=T*w+E*R+x*O+b*F,a[11]=T*g+E*P+x*j+b*q,a[15]=T*A+E*V+x*K+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],v=e[3],_=e[7],f=e[11],m=e[15],T=l*p-c*u,E=o*p-c*d,x=o*u-l*d,b=r*p-c*h,S=r*u-l*h,w=r*d-o*h;return t*(_*T-f*E+m*x)-s*(v*T-f*b+m*S)+i*(v*E-_*b+m*w)-a*(v*x-_*S+f*w)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-s*(a*h-o*l)+i*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],v=e[12],_=e[13],f=e[14],m=e[15],T=t*o-s*r,E=t*l-i*r,x=t*c-a*r,b=s*l-i*o,S=s*c-a*o,w=i*c-a*l,g=h*_-d*v,A=h*f-u*v,I=h*m-p*v,R=d*f-u*_,P=d*m-p*_,V=u*m-p*f,L=T*V-E*P+x*R+b*I-S*A+w*g;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=(o*V-l*P+c*R)*O,e[1]=(i*P-s*V-a*R)*O,e[2]=(_*w-f*S+m*b)*O,e[3]=(u*S-d*w-p*b)*O,e[4]=(l*I-r*V-c*A)*O,e[5]=(t*V-i*I+a*A)*O,e[6]=(f*x-v*w-m*E)*O,e[7]=(h*w-u*x+p*E)*O,e[8]=(r*P-o*I+c*g)*O,e[9]=(s*I-t*P-a*g)*O,e[10]=(v*S-_*x+m*T)*O,e[11]=(d*x-h*S-p*T)*O,e[12]=(o*A-r*R-l*g)*O,e[13]=(t*R-s*A+i*g)*O,e[14]=(_*E-v*b-f*T)*O,e[15]=(h*b-d*E+u*T)*O,this}scale(e){let t=this.elements,s=e.x,i=e.y,a=e.z;return t[0]*=s,t[4]*=i,t[8]*=a,t[1]*=s,t[5]*=i,t[9]*=a,t[2]*=s,t[6]*=i,t[10]*=a,t[3]*=s,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,i))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),i=Math.sin(t),a=1-s,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+s,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+s,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,i,a,r){return this.set(1,s,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,s){let i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,u=a*c,p=a*h,v=a*d,_=r*h,f=r*d,m=o*d,T=l*c,E=l*h,x=l*d,b=s.x,S=s.y,w=s.z;return i[0]=(1-(_+m))*b,i[1]=(p+x)*b,i[2]=(v-E)*b,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(u+m))*S,i[6]=(f+T)*S,i[7]=0,i[8]=(v+E)*w,i[9]=(f-T)*w,i[10]=(1-(u+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,s){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return s.set(1,1,1),t.identity(),this;let r=Pi.set(i[0],i[1],i[2]).length(),o=Pi.set(i[4],i[5],i[6]).length(),l=Pi.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Bn.copy(this);let c=1/r,h=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),s.x=r,s.y=o,s.z=l,this}makePerspective(e,t,s,i,a,r,o=Gn,l=!1){let c=this.elements,h=2*a/(t-e),d=2*a/(s-i),u=(t+e)/(t-e),p=(s+i)/(s-i),v,_;if(l)v=a/(r-a),_=r*a/(r-a);else if(o===Gn)v=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Fa)v=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,s,i,a,r,o=Gn,l=!1){let c=this.elements,h=2/(t-e),d=2/(s-i),u=-(t+e)/(t-e),p=-(s+i)/(s-i),v,_;if(l)v=1/(r-a),_=r/(r-a);else if(o===Gn)v=-2/(r-a),_=-(r+a)/(r-a);else if(o===Fa)v=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<16;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};$o.prototype.isMatrix4=!0;var wt=$o,Pi=new H,Bn=new wt,lm=new H(0,0,0),cm=new H(1,1,1),Ps=new H,$r=new H,_n=new H,Ah=new wt,Eh=new ss,Fs=class n{constructor(e=0,t=0,s=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,i=this._order){return this._x=e,this._y=t,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fs.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,Ch=new H,Li=new ss,hs=new wt,qr=new H,Ca=new H,hm=new H,dm=new ss,Rh=new H(1,0,0),Ih=new H(0,1,0),Ph=new H(0,0,1),Lh={type:"added"},pm={type:"removed"},Ni={type:"childadded",child:null},vc={type:"childremoved",child:null},bn=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Fs,s=new ss,i=new H(1,1,1);function a(){s.setFromEuler(t,!1)}function r(){t.setFromQuaternion(s,void 0,!1)}t._onChange(a),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new qe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?qr.copy(e):qr.set(e,t,s);let i=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Ca,qr,this.up):hs.lookAt(qr,Ca,this.up),this.quaternion.setFromRotationMatrix(hs),i&&(hs.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(hs),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,i=this.children.length;s<i;s++){let r=this.children[s].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*s-a[8]*i,a[13]+=s-a[1]*t-a[5]*s-a[9]*i,a[14]+=i-a[2]*t-a[6]*s-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,s)}}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),v=r(e.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),d.length>0&&(s.shapes=d),u.length>0&&(s.skeletons=u),p.length>0&&(s.animations=p),v.length>0&&(s.nodes=v)}return s.object=i,s;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let i=e.children[s];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new H(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let i=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,s),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,s),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new es;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,s,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=s,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,s,i=Je.workingColorSpace){if(e=su(e,1),t=Qe(t,0,1),s=Qe(s,0,1),t===0)this.r=this.g=this.b=s;else{let a=s<=.5?s*(1+t):s+t-s*t,r=2*s-a;this.r=yc(r,a,e+1/3),this.g=yc(r,a,e),this.b=yc(r,a,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function s(a){a!==void 0&&parseFloat(a)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let s=Ed[e.toLowerCase()];return s!==void 0?this.setHex(s,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Je.workingToColorSpace(Qt.copy(this),e),Math.round(Qe(Qt.r*255,0,255))*65536+Math.round(Qe(Qt.g*255,0,255))*256+Math.round(Qe(Qt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Qt.copy(this),t);let s=Qt.r,i=Qt.g,a=Qt.b,r=Math.max(s,i,a),o=Math.min(s,i,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case s:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-s)/d+2;break;case a:l=(s-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=hn){Je.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,s=Qt.g,i=Qt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(e,t,s){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(Zr);let s=Na(Ls.h,Zr.h,t),i=Na(Ls.s,Zr.s,t),a=Na(Ls.l,Zr.l,t);return this.setHSL(s,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*s+a[6]*i,this.g=a[1]*t+a[4]*s+a[7]*i,this.b=a[2]*t+a[5]*s+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new ke;ke.NAMES=Ed;var Ji=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fs,this.environmentIntensity=1,this.environmentRotation=new Fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new H,ds=new H,_c=new H,ps=new H,Di=new H,Ui=new H,Nh=new H,xc=new H,bc=new H,Sc=new H,Mc=new St,wc=new St,Tc=new St,ks=class n{constructor(e=new H,t=new H,s=new H){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,i){i.subVectors(s,t),zn.subVectors(e,t),i.cross(zn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,s,i,a){zn.subVectors(i,t),ds.subVectors(s,t),_c.subVectors(e,t);let r=zn.dot(zn),o=zn.dot(ds),l=zn.dot(_c),c=ds.dot(ds),h=ds.dot(_c),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-p-v,v,p)}static containsPoint(e,t,s,i){return this.getBarycoord(e,t,s,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,s,i,a,r,o,l){return this.getBarycoord(e,t,s,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ps.x),l.addScaledVector(r,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,t,s,i,a,r){return Mc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Mc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,s),Tc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Mc,a.x),r.addScaledVector(wc,a.y),r.addScaledVector(Tc,a.z),r}static isFrontFacing(e,t,s,i){return zn.subVectors(s,t),ds.subVectors(e,t),zn.cross(ds).dot(i)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,i){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,s,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),zn.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,i,a){return n.getInterpolation(e,this.a,this.b,this.c,t,s,i,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,i=this.b,a=this.c,r,o;Di.subVectors(i,s),Ui.subVectors(a,s),xc.subVectors(e,s);let l=Di.dot(xc),c=Ui.dot(xc);if(l<=0&&c<=0)return t.copy(s);bc.subVectors(e,i);let h=Di.dot(bc),d=Ui.dot(bc);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(s).addScaledVector(Di,r);Sc.subVectors(e,a);let p=Di.dot(Sc),v=Ui.dot(Sc);if(v>=0&&p<=v)return t.copy(a);let _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(s).addScaledVector(Ui,o);let f=h*v-p*d;if(f<=0&&d-h>=0&&p-v>=0)return Nh.subVectors(a,i),o=(d-h)/(d-h+(p-v)),t.copy(i).addScaledVector(Nh,o);let m=1/(f+_+u);return r=_*m,o=u*m,t.copy(s).addScaledVector(Di,r).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Os=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let a=s.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Vn):Vn.fromBufferAttribute(a,r),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Xr.copy(s.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}let i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),Yr.subVectors(this.max,Ra),ki.subVectors(e.a,Ra),Fi.subVectors(e.b,Ra),Oi.subVectors(e.c,Ra),Ns.subVectors(Fi,ki),Ds.subVectors(Oi,Fi),li.subVectors(ki,Oi);let t=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-li.z,li.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,li.z,0,-li.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-li.y,li.x,0];return!Ac(t,ki,Fi,Oi,Yr)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,ki,Fi,Oi,Yr))?!1:(Jr.crossVectors(Ns,Ds),t=[Jr.x,Jr.y,Jr.z],Ac(t,ki,Fi,Oi,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,Xr=new Os,ki=new H,Fi=new H,Oi=new H,Ns=new H,Ds=new H,li=new H,Ra=new H,Yr=new H,Jr=new H,ci=new H;function Ac(n,e,t,s,i){for(let a=0,r=n.length-3;a<=r;a+=3){ci.fromArray(n,a);let o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),h=s.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new H,Kr=new Oe,mm=0,Rt=class extends ns{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Sd,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[s+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Gi(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=un(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),s=un(s,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this}setXYZW(e,t,s,i,a){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),s=un(s,this.array),i=un(i,this.array),a=un(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Va=class extends Rt{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var Ha=class extends Rt{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var xt=class extends Rt{constructor(e,t,s){super(new Float32Array(e),t,s)}},gm=new Os,Ia=new H,Ec=new H,pi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):gm.setFromPoints(e).getCenter(s);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,s.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),i=(s-this.radius)*.5;this.center.addScaledVector(Ia,i/s),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Ec)),this.expandByPoint(Ia.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vm=0,Pn=new wt,Cc=new bn,Bi=new H,xn=new Os,Pa=new Os,Vt=new H,Ut=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?Ha:Va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let a=new qe().getNormalMatrix(e);s.applyNormalMatrix(a),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,s){return Pn.makeTranslation(e,t,s),this.applyMatrix4(Pn),this}scale(e,t,s){return Pn.makeScale(e,t,s),this.applyMatrix4(Pn),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(s,3))}else{let s=Math.min(e.length,t.count);for(let i=0;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,i=t.length;s<i;s++){let a=t[s];xn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let s=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(xn.min,Pa.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,Pa.max),xn.expandByPoint(Vt)):(xn.expandByPoint(Pa.min),xn.expandByPoint(Pa.max))}xn.getCenter(s);let i=0;for(let a=0,r=e.count;a<r;a++)Vt.fromBufferAttribute(e,a),i=Math.max(i,s.distanceToSquared(Vt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),Vt.add(Bi)),i=Math.max(i,s.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,i=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new Rt(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let g=0;g<s.count;g++)o[g]=new H,l[g]=new H;let c=new H,h=new H,d=new H,u=new Oe,p=new Oe,v=new Oe,_=new H,f=new H;function m(g,A,I){c.fromBufferAttribute(s,g),h.fromBufferAttribute(s,A),d.fromBufferAttribute(s,I),u.fromBufferAttribute(a,g),p.fromBufferAttribute(a,A),v.fromBufferAttribute(a,I),h.sub(c),d.sub(c),p.sub(u),v.sub(u);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(R),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),o[g].add(_),o[A].add(_),o[I].add(_),l[g].add(f),l[A].add(f),l[I].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let g=0,A=T.length;g<A;++g){let I=T[g],R=I.start,P=I.count;for(let V=R,L=R+P;V<L;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let E=new H,x=new H,b=new H,S=new H;function w(g){b.fromBufferAttribute(i,g),S.copy(b);let A=o[g];E.copy(A),E.sub(b.multiplyScalar(b.dot(A))).normalize(),x.crossVectors(S,A);let R=x.dot(l[g])<0?-1:1;r.setXYZW(g,E.x,E.y,E.z,R)}for(let g=0,A=T.length;g<A;++g){let I=T[g],R=I.start,P=I.count;for(let V=R,L=R+P;V<L;V+=3)w(e.getX(V+0)),w(e.getX(V+1)),w(e.getX(V+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let u=0,p=s.count;u<p;u++)s.setXYZ(u,0,0,0);let i=new H,a=new H,r=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,f),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(s,v),l.fromBufferAttribute(s,_),c.fromBufferAttribute(s,f),o.add(h),l.add(h),c.add(h),s.setXYZ(v,o.x,o.y,o.z),s.setXYZ(_,l.x,l.y,l.z),s.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),s.setXYZ(u+0,h.x,h.y,h.z),s.setXYZ(u+1,h.x,h.y,h.z),s.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,v=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)u[v++]=c[p++]}return new Rt(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,s=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,s);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,s);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let l in s){let c=s[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rc=new H,ym=new H,_m=new qe,Hn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,i){return this.normal.set(e,t,s),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let i=Rc.subVectors(s,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let i=e.delta(Rc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return s===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||_m.getNormalMatrix(e),i=this.coplanarPoint(Rc).applyMatrix4(e),a=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xm=0,Bs=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=ta,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Wc,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector2&&s&&s.isVector2||i&&i.isEuler&&s&&s.isEuler||i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=i(e.textures),r=i(e.images);a.length>0&&(s.textures=a),r.length>0&&(s.images=r)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Hn().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Oe().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let i=t.length;s=new Array(i);for(let a=0;a!==i;++a)s[a]=t[a].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ms=new H,Ic=new H,jr=new H,Qr=new H,Ga=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,s,i){Ic.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Ic);let a=e.distanceTo(t)*.5,r=-this.direction.dot(jr),o=Qr.dot(this.direction),l=-Qr.dot(jr),c=Qr.lengthSq(),h=Math.abs(1-r*r),d,u,p,v;if(h>0)if(d=r*l-o,u=r*o-l,v=a*h,d>=0)if(u>=-v)if(u<=v){let _=1/h;d*=_,u*=_,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ic).addScaledVector(jr,u),p}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let s=ms.dot(this.direction),i=ms.dot(ms)-s*s,a=e.radius*e.radius;if(i>a)return null;let r=Math.sqrt(a-i),o=s-r,l=s+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,i,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(s=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(s=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),s>r||a>i||((a>s||isNaN(s))&&(s=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),s>l||o>i)||((o>s||s!==s)&&(s=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,s,i,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,p=e.z-r.z,v=t.x-r.x,_=t.y-r.y,f=t.z-r.z,m=s.x-r.x,T=s.y-r.y,E=s.z-r.z,x=Math.abs(l),b=Math.abs(c),S=Math.abs(h),w,g,A,I,R,P,V,L,O,j,K,N;if(x>=b&&x>=S?(A=l,P=d,O=v,N=m,l>=0?(w=c,g=h,I=u,R=p,V=_,L=f,j=T,K=E):(w=h,g=c,I=p,R=u,V=f,L=_,j=E,K=T)):b>=S?(A=c,P=u,O=_,N=T,c>=0?(w=h,g=l,I=p,R=d,V=f,L=v,j=E,K=m):(w=l,g=h,I=d,R=p,V=v,L=f,j=m,K=E)):(A=h,P=p,O=f,N=E,h>=0?(w=l,g=c,I=d,R=u,V=v,L=_,j=m,K=T):(w=c,g=l,I=u,R=d,V=_,L=v,j=T,K=m)),A===0)return null;let F=w/A,q=g/A,$=1/A,ie=I-F*P,le=R-q*P,xe=V-F*O,we=L-q*O,Be=j-F*N,Y=K-q*N,ne=Be*we-Y*xe,Me=ie*Y-le*Be,ze=xe*le-we*ie;if(i){if(ne<0||Me<0||ze<0)return null}else if((ne<0||Me<0||ze<0)&&(ne>0||Me>0||ze>0))return null;let pe=ne+Me+ze;if(pe===0)return null;let Ze=$*(ne*P+Me*O+ze*N);return(pe>0?Ze<0:Ze>0)?null:this.at(Ze/pe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends Bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dh=new wt,ui=new Ga,eo=new pi,Uh=new H,to=new H,no=new H,so=new H,Pc=new H,io=new H,kh=new H,ao=new H,ht=class extends bn{constructor(e=new Ut,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let s=this.geometry,i=s.attributes.position,a=s.morphAttributes.position,r=s.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){io.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Pc.fromBufferAttribute(d,e),r?io.addScaledVector(Pc,h):io.addScaledVector(Pc.sub(t),h))}t.add(io)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),eo.copy(s.boundingSphere),eo.applyMatrix4(a),ui.copy(e.ray).recast(e.near),!(eo.containsPoint(ui.origin)===!1&&(ui.intersectSphere(eo,Uh)===null||ui.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Dh.copy(a).invert(),ui.copy(e.ray).applyMatrix4(Dh),!(s.boundingBox!==null&&ui.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,s){let i,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,_=u.length;v<_;v++){let f=u[v],m=r[f.materialIndex],T=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let x=T,b=E;x<b;x+=3){let S=o.getX(x),w=o.getX(x+1),g=o.getX(x+2);i=ro(this,m,e,s,c,h,d,S,w,g),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=v,m=_;f<m;f+=3){let T=o.getX(f),E=o.getX(f+1),x=o.getX(f+2);i=ro(this,r,e,s,c,h,d,T,E,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,_=u.length;v<_;v++){let f=u[v],m=r[f.materialIndex],T=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let x=T,b=E;x<b;x+=3){let S=x,w=x+1,g=x+2;i=ro(this,m,e,s,c,h,d,S,w,g),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=v,m=_;f<m;f+=3){let T=f,E=f+1,x=f+2;i=ro(this,r,e,s,c,h,d,T,E,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function bm(n,e,t,s,i,a,r,o){let l;if(e.side===$t?l=s.intersectTriangle(r,a,i,!0,o):l=s.intersectTriangle(i,a,r,e.side===Ws,o),l===null)return null;ao.copy(o),ao.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:n}}function ro(n,e,t,s,i,a,r,o,l,c){n.getVertexPosition(o,to),n.getVertexPosition(l,no),n.getVertexPosition(c,so);let h=bm(n,e,t,s,to,no,so,kh);if(h){let d=new H;ks.getBarycoord(kh,to,no,so,d),i&&(h.uv=ks.getInterpolatedAttribute(i,o,l,c,d,new Oe)),a&&(h.uv1=ks.getInterpolatedAttribute(a,o,l,c,d,new Oe)),r&&(h.normal=ks.getInterpolatedAttribute(r,o,l,c,d,new H),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};ks.getNormal(to,no,so,u.normal),h.face=u,h.barycoord=d}return h}var Co=class extends fn{constructor(e=null,t=1,s=1,i,a,r,o,l,c=Ht,h=Ht,d,u){super(null,r,o,l,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=new pi,Sm=new Oe(.5,.5),oo=new H,Wa=class{constructor(e=new Hn,t=new Hn,s=new Hn,i=new Hn,a=new Hn,r=new Hn){this.planes=[e,t,s,i,a,r]}set(e,t,s,i,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(s),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Gn,s=!1){let i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],p=a[7],v=a[8],_=a[9],f=a[10],m=a[11],T=a[12],E=a[13],x=a[14],b=a[15];if(i[0].setComponents(c-r,p-h,m-v,b-T).normalize(),i[1].setComponents(c+r,p+h,m+v,b+T).normalize(),i[2].setComponents(c+o,p+d,m+_,b+E).normalize(),i[3].setComponents(c-o,p-d,m-_,b-E).normalize(),s)i[4].setComponents(l,u,f,x).normalize(),i[5].setComponents(c-l,p-u,m-f,b-x).normalize();else if(i[4].setComponents(c-l,p-u,m-f,b-x).normalize(),t===Gn)i[5].setComponents(c+l,p+u,m+f,b+x).normalize();else if(t===Fa)i[5].setComponents(l,u,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);let t=Sm.distanceTo(e.center);return hi.radius=.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,s=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(s)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let i=t[s];if(oo.x=i.normal.x>0?e.max.x:e.min.x,oo.y=i.normal.y>0?e.max.y:e.min.y,oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ro=class extends Bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fh=new wt,Fc=new Ga,lo=new pi,co=new H,Ki=class extends bn{constructor(e=new Ut,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),lo.copy(s.boundingSphere),lo.applyMatrix4(i),lo.radius+=a,e.ray.intersectsSphere(lo)===!1)return;Fh.copy(i).invert(),Fc.copy(e.ray).applyMatrix4(Fh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=s.index,d=s.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let v=u,_=p;v<_;v++){let f=c.getX(v);co.fromBufferAttribute(d,f),Oh(co,f,l,i,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=u,_=p;v<_;v++)co.fromBufferAttribute(d,v),Oh(co,v,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Oh(n,e,t,s,i,a,r){let o=Fc.distanceSqToPoint(n);if(o<t){let l=new H;Fc.closestPointToPoint(n,l),l.applyMatrix4(s);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var $a=class extends fn{constructor(e=[],t=$s,s,i,a,r,o,l,c,h){super(e,t,s,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var zs=class extends fn{constructor(e,t,s=qn,i,a,r,o=Ht,l=Ht,c,h=ts,d=1){if(h!==ts&&h!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,a,r,o,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Io=class extends zs{constructor(e,t=qn,s=$s,i,a,r=Ht,o=Ht,l,c=ts){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,s,i,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ji=class n extends Ut{constructor(e=1,t=1,s=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:i,heightSegments:a,depthSegments:r};let o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;v("z","y","x",-1,-1,s,t,e,r,a,0),v("z","y","x",1,-1,s,t,-e,r,a,1),v("x","z","y",1,1,e,s,t,i,r,2),v("x","z","y",1,-1,e,s,-t,i,r,3),v("x","y","z",1,-1,e,t,s,i,a,4),v("x","y","z",-1,-1,e,t,-s,i,a,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function v(_,f,m,T,E,x,b,S,w,g,A){let I=x/w,R=b/g,P=x/2,V=b/2,L=S/2,O=w+1,j=g+1,K=0,N=0,F=new H;for(let q=0;q<j;q++){let $=q*R-V;for(let ie=0;ie<O;ie++){let le=ie*I-P;F[_]=le*T,F[f]=$*E,F[m]=L,c.push(F.x,F.y,F.z),F[_]=0,F[f]=0,F[m]=S>0?1:-1,h.push(F.x,F.y,F.z),d.push(ie/w),d.push(1-q/g),K+=1}}for(let q=0;q<g;q++)for(let $=0;$<w;$++){let ie=u+$+O*q,le=u+$+O*(q+1),xe=u+($+1)+O*(q+1),we=u+($+1)+O*q;l.push(ie,le,we),l.push(le,xe,we),N+=6}o.addGroup(p,N,A),p+=N,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Za=class n extends Ut{constructor(e=1,t=32,s=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:i},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new H,h=new Oe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=s+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ys=class n extends Ut{constructor(e=1,t=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:i};let a=e/2,r=t/2,o=Math.floor(s),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],v=[],_=[],f=[];for(let m=0;m<h;m++){let T=m*u-r;for(let E=0;E<c;E++){let x=E*d-a;v.push(x,-T,0),_.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let E=T+c*m,x=T+c*(m+1),b=T+1+c*(m+1),S=T+1+c*m;p.push(E,x,S),p.push(x,b,S)}this.setIndex(p),this.setAttribute("position",new xt(v,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xa=class n extends Ut{constructor(e=.5,t=1,s=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:i,thetaStart:a,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,p=new H,v=new Oe;for(let _=0;_<=i;_++){for(let f=0;f<=s;f++){let m=a+f/s*r;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}d+=u}for(let _=0;_<i;_++){let f=_*(s+1);for(let m=0;m<s;m++){let T=m+f,E=T,x=T+s+1,b=T+s+2,S=T+1;o.push(E,x,S),o.push(x,b,S)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var is=class n extends Ut{constructor(e=1,t=32,s=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new H,u=new H,p=[],v=[],_=[],f=[];for(let m=0;m<=s;m++){let T=[],E=m/s,x=r+E*o,b=e*Math.cos(x),S=Math.sqrt(e*e-b*b),w=0;m===0&&r===0?w=.5/t:m===s&&l===Math.PI&&(w=-.5/t);for(let g=0;g<=t;g++){let A=g/t,I=i+A*a;d.x=-S*Math.cos(I),d.y=b,d.z=S*Math.sin(I),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(A+w,1-E),T.push(c++)}h.push(T)}for(let m=0;m<s;m++)for(let T=0;T<t;T++){let E=h[m][T+1],x=h[m][T],b=h[m+1][T],S=h[m+1][T+1];(m!==0||r>0)&&p.push(E,x,S),(m!==s-1||l<Math.PI)&&p.push(x,b,S)}this.setIndex(p),this.setAttribute("position",new xt(v,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function vi(n){let e={};for(let t in n){e[t]={};for(let s in n[t]){let i=n[t][s];if(Bh(i))i.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=i.clone();else if(Array.isArray(i))if(Bh(i[0])){let a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();e[t][s]=a}else e[t][s]=i.slice();else e[t][s]=i}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let s=vi(n[t]);for(let i in s)e[i]=s[i]}return e}function Bh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function iu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var bs={clone:vi,merge:tn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends Bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let i=e.uniforms[s];switch(this.uniforms[s]={},i.type){case"t":this.uniforms[s].value=t[i.value]||null;break;case"c":this.uniforms[s].value=new ke().setHex(i.value);break;case"v2":this.uniforms[s].value=new Oe().fromArray(i.value);break;case"v3":this.uniforms[s].value=new H().fromArray(i.value);break;case"v4":this.uniforms[s].value=new St().fromArray(i.value);break;case"m3":this.uniforms[s].value=new qe().fromArray(i.value);break;case"m4":this.uniforms[s].value=new wt().fromArray(i.value);break;default:this.uniforms[s].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qi=class extends tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Po=class extends Bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zi(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vs=class{constructor(e,t,s,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,i=t[s],a=t[s-1];n:{e:{let r;t:{s:if(!(e<i)){for(let o=s+2;;){if(i===void 0){if(e<a)break s;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===o)break;if(a=i,i=t[++s],e<i)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(s=2,a=o);for(let l=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(i=a,a=t[--s-1],e>=a)break e}r=s,s=0;break t}break n}for(;s<r;){let o=s+r>>>1;e<t[o]?r=o:s=o+1}if(i=t[s],a=t[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,i)}return this.interpolate_(s,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=s[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Vs{constructor(e,t,s,i){super(e,t,s,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,s){let i=this.parameterPositions,a=e-2,r=e+1,o=i[a],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:a=e,o=2*t-s;break;case kc:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:r=e,l=2*s-t;break;case kc:r=1,l=s+i[1]-i[0];break;default:r=e-1,l=t}let c=(s-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-s),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(s-t)/(i-t),_=v*v,f=_*v,m=-u*f+2*u*_-u*v,T=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*v+1,E=(-1-p)*f+(1.5+p)*_+.5*v,x=p*f-p*_;for(let b=0;b!==o;++b)a[b]=m*r[h+b]+T*r[c+b]+E*r[l+b]+x*r[d+b];return a}},Do=class extends Vs{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(s-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*d+r[l+u]*h;return a}},Uo=class extends Vs{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends Vs{interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(s-t)/(i-t),_=1-v;for(let f=0;f!==o;++f)a[f]=r[c+f]*_+r[l+f]*v;return a}let u=o*2,p=e-1;for(let v=0;v!==o;++v){let _=r[c+v],f=r[l+v],m=p*u+v*2,T=d[m],E=d[m+1],x=e*u+v*2,b=h[x],S=h[x+1],w=Em(s,t,T,b,i);a[v]=Cd(w,_,E,S,f)}return a}};function Cd(n,e,t,s,i){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*s+n*n*n*i}function Am(n,e,t,s,i){let a=1-n;return 3*a*a*(t-e)+6*a*n*(s-t)+3*n*n*(i-s)}function Em(n,e,t,s,i){let a=(n-e)/(i-e);for(let r=0;r<8;r++){let o=Cd(a,e,t,s,i)-n;if(Math.abs(o)<1e-10)break;let l=Am(a,e,t,s,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Sn=class{constructor(e,t,s,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zi(t,this.TimeBufferType),this.values=zi(s,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:zi(e.times,Array),values:zi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(s.interpolation=i),Lc(e.settings)&&(s.settings={inTangents:zi(e.settings.inTangents,Array),outTangents:zi(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return He("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]*=e;Lc(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,i=s.length,a=0,r=i-1;for(;a!==i&&s[a]<e;)++a;for(;r!==-1&&s[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=s.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,i=this.values,a=s.length;a===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=s[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){$e("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&Hf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),i=this.getInterpolation()===po,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*s,u=d-s,p=d+s;for(let v=0;v!==s;++v){let _=t[d+v];if(_!==t[u+v]||_!==t[p+v]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*s,u=r*s;for(let p=0;p!==s;++p)t[u+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*s,l=r*s,c=0;c!==s;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,i=new s(this.name,e,t);return i.createInterpolant=this.createInterpolant,Lc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function zh(n,e){for(let t=0,s=n.length;t!==s;t+=2)n[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=wo;var Hs=class extends Sn{constructor(e,t,s){super(e,t,s)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Da;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Sn{constructor(e,t,s,i){super(e,t,s,i)}};Fo.prototype.ValueTypeName="color";var Oo=class extends Sn{constructor(e,t,s,i){super(e,t,s,i)}};Oo.prototype.ValueTypeName="number";var Bo=class extends Vs{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(s-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)ss.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ya=class extends Sn{constructor(e,t,s,i){super(e,t,s,i)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Sn{constructor(e,t,s){super(e,t,s)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Da;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Sn{constructor(e,t,s,i){super(e,t,s,i)}};zo.prototype.ValueTypeName="vector";var Vo=class{constructor(e,t,s){let i=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new Vo,Ho=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(i,a){s.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=new H,ho=new ss,jn=new H,Ja=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,ho,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,ho,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(uo,ho,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,ho,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new H,Vh=new Oe,Hh=new Oe,en=class extends Ja{constructor(e=50,t=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Hh),t.subVectors(Hh,Vh)}setViewOffset(e,t,s,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(La*.5*this.fov)/this.zoom,s=2*t,i=this.aspect*s,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*s/c,i*=r.width/l,s*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _s=class extends Ja{constructor(e=-1,t=1,s=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=s-e,r=s+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Vi=-90,Hi=1,Go=class extends bn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(Vi,Hi,e,t);i.layers=this.layers,this.add(i);let a=new en(Vi,Hi,e,t);a.layers=this.layers,this.add(a);let r=new en(Vi,Hi,e,t);r.layers=this.layers,this.add(r);let o=new en(Vi,Hi,e,t);o.layers=this.layers,this.add(o);let l=new en(Vi,Hi,e,t);l.layers=this.layers,this.add(l);let c=new en(Vi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,i,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(s,0,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(s,1,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(s,2,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(s,3,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,4,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),s.texture.generateMipmaps=_,e.setRenderTarget(s,5,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=v,s.texture.needsPMREMUpdate=!0}},Wo=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ka=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Cm(){this._document.hidden===!1&&this.reset()}var au="\\[\\]\\.:\\/",Rm=new RegExp("["+au+"]","g"),ru="[^"+au+"]",Im="[^"+au.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",ru),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Um=new RegExp("^"+Pm+Lm+Nm+Dm+"$"),km=["material","materials","bones","map"],Oc=class{constructor(e,t,s){let i=s||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,i=this._bindings[s];i!==void 0&&i.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=s.length;i!==a;++i)s[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},_t=class n{constructor(e,t,s){this.path=t,this.parsedPath=s||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,s):new n(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(e){let t=Um.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=s.nodeName&&s.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=s.nodeName.substring(i+1);km.indexOf(a)!==-1&&(s.nodeName=s.nodeName.substring(0,i),s.objectName=a)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=s(o.children);if(l)return l}return null},i=s(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)e[t++]=s[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=t.objectIndex;switch(s){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Oc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var du=class du{constructor(e,t,s,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=s,a[3]=i,this}};du.prototype.isMatrix2=!0;var Bc=du;function ou(n,e,t,s){let i=Fm(s);switch(t){case Kc:return n*e;case Qc:return n*e/i.components*i.byteLength;case jo:return n*e/i.components*i.byteLength;case Xs:return n*e*2/i.components*i.byteLength;case Qo:return n*e*2/i.components*i.byteLength;case jc:return n*e*3/i.components*i.byteLength;case Nn:return n*e*4/i.components*i.byteLength;case el:return n*e*4/i.components*i.byteLength;case or:case lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cr:case ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case il:return Math.max(n,16)*Math.max(e,8)/4;case tl:case sl:return Math.max(n,8)*Math.max(e,8)/2;case al:case rl:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case hr:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dr:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fm(n){switch(n){case wn:case Zc:return{byteLength:1,components:1};case na:case Xc:case kt:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case qn:case Yo:case Zn:return{byteLength:4,components:1};case Yc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Kd(){let n=null,e=!1,t=null,s=null;function i(a,r){s=n.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(s=n.requestAnimationFrame(i),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Bm(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function s(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<d.length;p++){let v=d[u],_=d[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,v=d.length;p<v;p++){let _=d[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,iv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,rv=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,lv=`#define PHONG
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
}`,cv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:zm,alphahash_pars_fragment:Vm,alphamap_fragment:Hm,alphamap_pars_fragment:Gm,alphatest_fragment:Wm,alphatest_pars_fragment:$m,aomap_fragment:qm,aomap_pars_fragment:Zm,batching_pars_vertex:Xm,batching_vertex:Ym,begin_vertex:Jm,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:sg,clipping_planes_vertex:ig,color_fragment:ag,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:lg,common:cg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:hg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:fg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:yg,envmap_common_pars_fragment:_g,envmap_pars_fragment:xg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Lg,envmap_vertex:Sg,fog_vertex:Mg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Pg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ug,lights_phong_pars_fragment:kg,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:zg,lights_fragment_end:Vg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:qg,map_fragment:Zg,map_pars_fragment:Xg,map_particle_fragment:Yg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Qg,morphcolor_vertex:e0,morphnormal_vertex:t0,morphtarget_pars_vertex:n0,morphtarget_vertex:s0,normal_fragment_begin:i0,normal_fragment_maps:a0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:f0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:v0,dithering_fragment:y0,dithering_pars_fragment:_0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:M0,shadowmap_vertex:w0,shadowmask_pars_fragment:T0,skinbase_vertex:A0,skinning_pars_vertex:E0,skinning_vertex:C0,skinnormal_vertex:R0,specularmap_fragment:I0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:N0,transmission_fragment:D0,transmission_pars_fragment:U0,uv_pars_fragment:k0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:z0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:$0,depth_vert:q0,depth_frag:Z0,distance_vert:X0,distance_frag:Y0,equirect_vert:J0,equirect_frag:K0,linedashed_vert:j0,linedashed_frag:Q0,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:sv,meshmatcap_vert:iv,meshmatcap_frag:av,meshnormal_vert:rv,meshnormal_frag:ov,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:uv,meshphysical_frag:hv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:fv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:yv,sprite_frag:_v},_e={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},rs={basic:{uniforms:tn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:tn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:tn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:tn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:tn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:tn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:tn([_e.points,_e.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:tn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:tn([_e.common,_e.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:tn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:tn([_e.sprite,_e.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:tn([_e.common,_e.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:tn([_e.lights,_e.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};rs.physical={uniforms:tn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Nl={r:0,b:0,g:0},xv=new wt,jd=new qe;jd.set(-1,0,0,0,1,0,0,0,1);function bv(n,e,t,s,i,a){let r=new ke(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function p(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let x=T.backgroundBlurriness>0;E=e.get(E,x)}return E}function v(T){let E=!1,x=p(T);x===null?f(r,o):x&&x.isColor&&(f(x,1),E=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,E){let x=p(E);x&&(x.isCubeTexture||x.mapping===ar)?(c===void 0&&(c=new ht(new ji(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:vi(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=Je.getTransfer(x.colorSpace)!==st,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new ys(2,2),new tt({name:"BackgroundMaterial",uniforms:vi(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Je.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,E){T.getRGB(Nl,iu(n)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,E,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(T,E=1){r.set(T),o=E,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,f(r,o)},render:v,addToRenderList:_,dispose:m}}function Sv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},i=u(null),a=i,r=!1;function o(R,P,V,L,O){let j=!1,K=d(R,L,V,P);a!==K&&(a=K,c(a.object)),j=p(R,L,V,O),j&&v(R,L,V,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(R,P,V,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function d(R,P,V,L){let O=L.wireframe===!0,j=s[P.id];j===void 0&&(j={},s[P.id]=j);let K=R.isInstancedMesh===!0?R.id:0,N=j[K];N===void 0&&(N={},j[K]=N);let F=N[V.id];F===void 0&&(F={},N[V.id]=F);let q=F[O];return q===void 0&&(q=u(l()),F[O]=q),q}function u(R){let P=[],V=[],L=[];for(let O=0;O<t;O++)P[O]=0,V[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,P,V,L){let O=a.attributes,j=P.attributes,K=0,N=V.getAttributes();for(let F in N)if(N[F].location>=0){let $=O[F],ie=j[F];if(ie===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),$===void 0||$.attribute!==ie||ie&&$.data!==ie.data)return!0;K++}return a.attributesNum!==K||a.index!==L}function v(R,P,V,L){let O={},j=P.attributes,K=0,N=V.getAttributes();for(let F in N)if(N[F].location>=0){let $=j[F];$===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let ie={};ie.attribute=$,$&&$.data&&(ie.data=$.data),O[F]=ie,K++}a.attributes=O,a.attributesNum=K,a.index=L}function _(){let R=a.newAttributes;for(let P=0,V=R.length;P<V;P++)R[P]=0}function f(R){m(R,0)}function m(R,P){let V=a.newAttributes,L=a.enabledAttributes,O=a.attributeDivisors;V[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),O[R]!==P&&(n.vertexAttribDivisor(R,P),O[R]=P)}function T(){let R=a.newAttributes,P=a.enabledAttributes;for(let V=0,L=P.length;V<L;V++)P[V]!==R[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function E(R,P,V,L,O,j,K){K===!0?n.vertexAttribIPointer(R,P,V,O,j):n.vertexAttribPointer(R,P,V,L,O,j)}function x(R,P,V,L){_();let O=L.attributes,j=V.getAttributes(),K=P.defaultAttributeValues;for(let N in j){let F=j[N];if(F.location>=0){let q=O[N];if(q===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let $=q.normalized,ie=q.itemSize,le=e.get(q);if(le===void 0)continue;let xe=le.buffer,we=le.type,Be=le.bytesPerElement,Y=we===n.INT||we===n.UNSIGNED_INT||q.gpuType===Yo;if(q.isInterleavedBufferAttribute){let ne=q.data,Me=ne.stride,ze=q.offset;if(ne.isInstancedInterleavedBuffer){for(let pe=0;pe<F.locationSize;pe++)m(F.location+pe,ne.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let pe=0;pe<F.locationSize;pe++)f(F.location+pe);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let pe=0;pe<F.locationSize;pe++)E(F.location+pe,ie/F.locationSize,we,$,Me*Be,(ze+ie/F.locationSize*pe)*Be,Y)}else{if(q.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne,q.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ne=0;ne<F.locationSize;ne++)f(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ne=0;ne<F.locationSize;ne++)E(F.location+ne,ie/F.locationSize,we,$,ie*Be,ie/F.locationSize*ne*Be,Y)}}else if(K!==void 0){let $=K[N];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(F.location,$);break;case 3:n.vertexAttrib3fv(F.location,$);break;case 4:n.vertexAttrib4fv(F.location,$);break;default:n.vertexAttrib1fv(F.location,$)}}}}T()}function b(){A();for(let R in s){let P=s[R];for(let V in P){let L=P[V];for(let O in L){let j=L[O];for(let K in j)h(j[K].object),delete j[K];delete L[O]}}delete s[R]}}function S(R){if(s[R.id]===void 0)return;let P=s[R.id];for(let V in P){let L=P[V];for(let O in L){let j=L[O];for(let K in j)h(j[K].object),delete j[K];delete L[O]}}delete s[R.id]}function w(R){for(let P in s){let V=s[P];for(let L in V){let O=V[L];if(O[R.id]===void 0)continue;let j=O[R.id];for(let K in j)h(j[K].object),delete j[K];delete O[R.id]}}}function g(R){for(let P in s){let V=s[P],L=R.isInstancedMesh===!0?R.id:0,O=V[L];if(O!==void 0){for(let j in O){let K=O[j];for(let N in K)h(K[N].object),delete K[N];delete O[j]}delete V[L],Object.keys(V).length===0&&delete s[P]}}}function A(){I(),r=!0,a!==i&&(a=i,c(a.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:g,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:f,disableUnusedAttributes:T}}function Mv(n,e,t){let s;function i(l){s=l}function a(l,c){n.drawArrays(s,l,c),t.update(c,s,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(s,l,c,h),t.update(c,s,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function wv(n,e,t,s){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==Nn&&s.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let g=w===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==wn&&w!==Zn&&!g&&s.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:x,maxSamples:b,samples:S}}function Tv(n){let e=this,t=null,s=0,i=!1,a=!1,r=new Hn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||s!==0||i;return i=u,s=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!i||v===null||v.length===0||a&&!f)a?h(null):c();else{let T=a?0:s,E=T*4,x=m.clippingState||null;l.value=x,x=h(v,u,E,p);for(let b=0;b!==E;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function h(d,u,p,v){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let m=p+_*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,x=p;E!==_;++E,x+=4)r.copy(d[E]).applyMatrix4(T,o),r.normal.toArray(f,x),f[x+3]=r.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var ra=4,Av=6,Ev=20,Cv=256,pr=new _s,Id=new ke,pu=null,fu=0,mu=0,gu=!1,Rv=new H,yi=new H,Ul=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,s=.1,i=100,a={}){let{size:r=256,position:o=Rv}=a;pu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(pu,fu,mu),this._renderer.xr.enabled=gu,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:kt,format:Nn,colorSpace:Ua,depthBuffer:!1},i=Pd(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,s);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Iv(a)),this._blurMaterial=Lv(a,e,t),this._ggxMaterial=Pv(a,e,t)}return i}_compileMaterial(e){let t=new ht(new Ut,e);this._renderer.compile(t,pr)}_sceneToCubeUV(e,t,s,i,a){let l=new en(90,1,t,s),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Id),d.toneMapping=$n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new ji,new vs({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,f=_.material,m=!1,T=e.background;T?T.isColor&&(f.color.copy(T),e.background=null,m=!0):(f.color.copy(Id),m=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[E],a.y,a.z)):x===1?(l.up.set(0,0,c[E]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[E],a.z)):(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[E]));let b=this._cubeSize;aa(i,x*b,E>2?b:0,b,b),d.setRenderTarget(i),m&&d.render(_,l),d.render(e,l)}d.toneMapping=p,d.autoClear=u,e.background=T}_textureToCubeUV(e,t){let s=this._renderer,i=e.mapping===$s||e.mapping===gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;aa(t,0,0,3*l,2*l),s.setRenderTarget(t),s.render(r,pr)}_applyPMREM(e){let t=this._renderer,s=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=s}_applyGGXFilter(e,t,s){let i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[s];o.material=r;let l=r.uniforms,c=s/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:v}=this,_=this._sizeLods[s],f=3*_*(s>v-ra?s-v+ra:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=v-t,aa(a,f,m,3*_,2*_),i.setRenderTarget(a),i.render(o,pr),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=v-s,aa(e,f,m,3*_,2*_),i.setRenderTarget(e),i.render(o,pr)}_blur(e,t,s,i){let a=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,s,r),this._blurPass(a,e,s,s,r)}_blurPass(e,t,s,i,a){let r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[i];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-s;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-ra?i-this._lodMax+ra:0),u=4*(this._cubeSize-h);aa(t,d,u,3*h,2*h),r.setRenderTarget(t),r.render(l,pr)}};function Iv(n){let e=[],t=[],s=n,i=n-ra+1+Av;for(let a=0;a<i;a++){let r=Math.pow(2,s);e.push(r);let o=1/(r-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,v=new Float32Array(p*u*d),_=new Float32Array(p*u*d);for(let m=0;m<d;m++){let T=m%3*2/3-1,E=m>2?0:-1,x=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(x,p*u*m);for(let b=0;b<u;b++){let S=h[b*2]*2-1,w=h[b*2+1]*2-1;m===0?yi.set(1,w,S):m===1?yi.set(-S,1,-w):m===2?yi.set(-S,w,1):m===3?yi.set(-1,w,-S):m===4?yi.set(-S,-1,w):yi.set(S,w,-1),yi.toArray(_,(m*u+b)*p)}}let f=new Ut;f.setAttribute("position",new Rt(v,p)),f.setAttribute("outputDirection",new Rt(_,p)),t.push(new ht(f,null)),s>ra&&s--}return{lodMeshes:t,sizeLods:e}}function Pd(n,e,t){let s=new Tt(n,e,t);return s.texture.mapping=ar,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function aa(n,e,t,s,i){n.viewport.set(e,t,s,i),n.scissor.set(e,t,s,i)}function Pv(n,e,t){return new tt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Lv(n,e,t){return new tt({name:"SphericalGaussianBlur",defines:{SAMPLES:Ev,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ld(){return new tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Nd(){return new tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ol(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var kl=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},i=[s,s,s,s,s,s];this.texture=new $a(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ji(5,5,5),a=new tt({name:"CubemapFromEquirect",uniforms:vi(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$t,blending:Ln});a.uniforms.tEquirect.value=t;let r=new ht(i,a),o=t.minFilter;return t.minFilter===qs&&(t.minFilter=Wt),new Go(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,s=!0,i=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,s,i);e.setRenderTarget(a)}};function Nv(n){let e=new WeakMap,t=new WeakMap,s=null;function i(u,p=!1){return u==null?null:p?r(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===qo||p===Zo)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new kl(v.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let p=u.mapping,v=p===qo||p===Zo,_=p===$s||p===gi;if(v||_){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return s===null&&(s=new Ul(n)),f=v?s.fromEquirectangular(u,f):s.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let T=u.image;return v&&T&&T.height>0||_&&T&&l(T)?(s===null&&(s=new Ul(n)),f=v?s.fromEquirectangular(u):s.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===qo?u.mapping=$s:p===Zo&&(u.mapping=gi),u}function l(u){let p=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:i,dispose:d}}function Dv(n){let e={};function t(s){if(e[s]!==void 0)return e[s];let i=n.getExtension(s);return e[s]=i,i}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let i=t(s);return i===null&&di("WebGLRenderer: "+s+" extension not supported."),i}}}function Uv(n,e,t,s){let i={},a=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete i[u.id];let p=a.get(u);p&&(e.remove(p),a.delete(u)),s.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,v=d.attributes.position,_=0;if(v===void 0)return;if(p!==null){let T=p.array;_=p.version;for(let E=0,x=T.length;E<x;E+=3){let b=T[E+0],S=T[E+1],w=T[E+2];u.push(b,S,S,w,w,b)}}else{let T=v.array;_=v.version;for(let E=0,x=T.length/3-1;E<x;E+=3){let b=E+0,S=E+1,w=E+2;u.push(b,S,S,w,w,b)}}let f=new(v.count>=65535?Ha:Va)(u,1);f.version=_;let m=a.get(d);m&&e.remove(m),a.set(d,f)}function h(d){let u=a.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function kv(n,e,t){let s;function i(d){s=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(s,u,a,d*r),t.update(u,s,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(s,u,a,d*r,p),t.update(u,s,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,u,0,a,d,0,p);let _=0;for(let f=0;f<p;f++)_+=u[f];t.update(_,s,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:s}}function Ov(n,e,t){let s=new WeakMap,i=new St;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=s.get(o);if(u===void 0||u.count!==d){let A=function(){w.dispose(),s.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;p===!0&&(E=1),v===!0&&(E=2),_===!0&&(E=3);let x=o.attributes.position.count*E,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*b*4*d),w=new Ba(S,x,b,d);w.type=Zn,w.needsUpdate=!0;let g=E*4;for(let I=0;I<d;I++){let R=f[I],P=m[I],V=T[I],L=x*b*4*I;for(let O=0;O<R.count;O++){let j=O*g;p===!0&&(i.fromBufferAttribute(R,O),S[L+j+0]=i.x,S[L+j+1]=i.y,S[L+j+2]=i.z,S[L+j+3]=0),v===!0&&(i.fromBufferAttribute(P,O),S[L+j+4]=i.x,S[L+j+5]=i.y,S[L+j+6]=i.z,S[L+j+7]=0),_===!0&&(i.fromBufferAttribute(V,O),S[L+j+8]=i.x,S[L+j+9]=i.y,S[L+j+10]=i.z,S[L+j+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:w,size:new Oe(x,b)},s.set(o,u),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Bv(n,e,t,s,i){let a=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),s.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var zv={[Qa]:"LINEAR_TONE_MAPPING",[er]:"REINHARD_TONE_MAPPING",[tr]:"CINEON_TONE_MAPPING",[mi]:"ACES_FILMIC_TONE_MAPPING",[sr]:"AGX_TONE_MAPPING",[ir]:"NEUTRAL_TONE_MAPPING",[nr]:"CUSTOM_TONE_MAPPING"};function Vv(n,e,t,s,i,a){let r=new Tt(e,t,{type:n,depthBuffer:i,stencilBuffer:a,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ut;c.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new Qi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(c,h),u=new _s(-1,1,1,-1,0,1),p=null,v=null,_=!1,f,m=null,T=[],E=!1;this.setSize=function(x,b){r.setSize(x,b),o!==null&&o.setSize(x,b),l!==null&&l.setSize(x,b);for(let S=0;S<T.length;S++){let w=T[S];w.setSize&&w.setSize(x,b)}},this.setEffects=function(x){T=x,E=T.length>0&&T[0].isRenderPass===!0;let b=r.width,S=r.height;T.length>0&&o===null&&(o=new Tt(b,S,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new Tt(b,S,{type:kt,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<T.length;w++){let g=T[w];g.setSize&&g.setSize(b,S)}},this.begin=function(x,b){if(_||x.toneMapping===$n&&T.length===0)return!1;if(m=b,b!==null){let S=b.width,w=b.height;(r.width!==S||r.height!==w)&&this.setSize(S,w)}return E===!1&&x.setRenderTarget(r),f=x.toneMapping,x.toneMapping=$n,!0},this.hasRenderPass=function(){return E},this.end=function(x,b){x.toneMapping=f,_=!0;let S=r,w=o;for(let g=0;g<T.length;g++){let A=T[g];A.enabled!==!1&&(A.render(x,w,S,b),A.needsSwap!==!1&&(S=w,w=w===o?l:o))}if(p!==x.outputColorSpace||v!==x.toneMapping){p=x.outputColorSpace,v=x.toneMapping,h.defines={},Je.getTransfer(p)===st&&(h.defines.SRGB_TRANSFER="");let g=zv[v];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(m),x.render(d,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Qd=new fn,_u=new zs(1,1),ep=new Ba,tp=new Eo,np=new $a,Dd=[],Ud=[],kd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function la(n,e,t){let s=n[0];if(s<=0||s>0)return n;let i=e*t,a=Dd[i];if(a===void 0&&(a=new Float32Array(i),Dd[i]=a),e!==0){s.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function Bl(n,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function qv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,s))return;Od.set(s),n.uniformMatrix2fv(this.addr,!1,Od),Ot(t,s)}}function Zv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,s))return;Fd.set(s),n.uniformMatrix3fv(this.addr,!1,Fd),Ot(t,s)}}function Xv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,s))return;kd.set(s),n.uniformMatrix4fv(this.addr,!1,kd),Ot(t,s)}}function Yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function Qv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function sy(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?(_u.compareFunction=t.isReversedDepthBuffer()?Ll:Pl,a=_u):a=Qd,t.setTexture2D(e||a,i)}function iy(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture3D(e||tp,i)}function ay(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTextureCube(e||np,i)}function ry(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture2DArray(e||ep,i)}function oy(n){switch(n){case 5126:return Hv;case 35664:return Gv;case 35665:return Wv;case 35666:return $v;case 35674:return qv;case 35675:return Zv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ry}}function ly(n,e){n.uniform1fv(this.addr,e)}function cy(n,e){let t=la(e,this.size,2);n.uniform2fv(this.addr,t)}function uy(n,e){let t=la(e,this.size,3);n.uniform3fv(this.addr,t)}function hy(n,e){let t=la(e,this.size,4);n.uniform4fv(this.addr,t)}function dy(n,e){let t=la(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function py(n,e){let t=la(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fy(n,e){let t=la(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function my(n,e){n.uniform1iv(this.addr,e)}function gy(n,e){n.uniform2iv(this.addr,e)}function vy(n,e){n.uniform3iv(this.addr,e)}function yy(n,e){n.uniform4iv(this.addr,e)}function _y(n,e){n.uniform1uiv(this.addr,e)}function xy(n,e){n.uniform2uiv(this.addr,e)}function by(n,e){n.uniform3uiv(this.addr,e)}function Sy(n,e){n.uniform4uiv(this.addr,e)}function My(n,e,t){let s=this.cache,i=e.length,a=Bl(t,i);Ft(s,a)||(n.uniform1iv(this.addr,a),Ot(s,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=_u:r=Qd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function wy(n,e,t){let s=this.cache,i=e.length,a=Bl(t,i);Ft(s,a)||(n.uniform1iv(this.addr,a),Ot(s,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||tp,a[r])}function Ty(n,e,t){let s=this.cache,i=e.length,a=Bl(t,i);Ft(s,a)||(n.uniform1iv(this.addr,a),Ot(s,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||np,a[r])}function Ay(n,e,t){let s=this.cache,i=e.length,a=Bl(t,i);Ft(s,a)||(n.uniform1iv(this.addr,a),Ot(s,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||ep,a[r])}function Ey(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return dy;case 35675:return py;case 35676:return fy;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return vy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return xy;case 36295:return by;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}var xu=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},bu=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let o=i[a];o.setValue(e,t[o.id],s)}}},vu=/(\w+)(\])?(\[|\.)?/g;function Bd(n,e){n.seq.push(e),n.map[e.id]=e}function Cy(n,e,t){let s=n.name,i=s.length;for(vu.lastIndex=0;;){let a=vu.exec(s),r=vu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Bd(t,c===void 0?new xu(o,n,e):new bu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Su(o),Bd(t,d)),t=d}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Cy(o,l,this)}let i=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,s,i){let a=this.map[t];a!==void 0&&a.setValue(e,s,i)}setOptional(e,t,s){let i=t[s];i!==void 0&&this.setValue(e,s,i)}static upload(e,t,s,i){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=s[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let s=[];for(let i=0,a=e.length;i!==a;++i){let r=e[i];r.id in t&&s.push(r)}return s}};function zd(n,e,t){let s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}var Ry=37297,Iy=0;function Py(n,e){let t=n.split(`
`),s=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){let o=r+1;s.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return s.join(`
`)}var Vd=new qe;function Ly(n){Je._getMatrix(Vd,Je.workingColorSpace,n);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case ka:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hd(n,e,t){let s=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(s&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Py(n.getShaderSource(e),o)}else return a}function Ny(n,e){let t=Ly(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Dy={[Qa]:"Linear",[er]:"Reinhard",[tr]:"Cineon",[mi]:"ACESFilmic",[sr]:"AgX",[ir]:"Neutral",[nr]:"Custom"};function Uy(n,e){let t=Dy[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new H;function ky(){Je.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Oy(n){let e=[];for(let t in n){let s=n[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function By(n,e){let t={},s=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){let a=n.getActiveAttrib(e,i),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function mr(n){return n!==""}function Gd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(zy,Hy)}var Vy=new Map;function Hy(n,e){let t=Ye[e];if(t===void 0){let s=Vy.get(e);if(s!==void 0)t=Ye[s],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Mu(t)}var Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(n){return n.replace(Gy,Wy)}function Wy(n,e,t,s){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function qd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var $y={[ja]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function qy(n){return $y[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[$s]:"ENVMAP_TYPE_CUBE",[gi]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE_UV"};function Xy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Zy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Yy={[gi]:"ENVMAP_MODE_REFRACTION"};function Jy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Yy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ky={[$c]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function jy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ky[n.combine]||"ENVMAP_BLENDING_NONE"}function Qy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function e_(n,e,t,s){let i=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=qy(t),c=Xy(t),h=Jy(t),d=jy(t),u=Qy(t),p=Fy(t),v=Oy(a),_=i.createProgram(),f,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(mr).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(f=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ye.tonemapping_pars_fragment:"",t.toneMapping!==$n?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),r=Mu(r),r=Gd(r,t),r=Wd(r,t),o=Mu(o),o=Gd(o,t),o=Wd(o,t),r=$d(r),o=$d(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=T+f+r,x=T+m+o,b=zd(i,i.VERTEX_SHADER,E),S=zd(i,i.FRAGMENT_SHADER,x);i.attachShader(_,b),i.attachShader(_,S),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){let P=i.getProgramInfoLog(_)||"",V=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(S)||"",O=P.trim(),j=V.trim(),K=L.trim(),N=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,_,b,S);else{let q=Hd(i,b,"vertex"),$=Hd(i,S,"fragment");$e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+$)}else O!==""?He("WebGLProgram: Program Info Log:",O):(j===""||K==="")&&(F=!1);F&&(R.diagnostics={runnable:N,programLog:O,vertexShader:{log:j,prefix:f},fragmentShader:{log:K,prefix:m}})}i.deleteShader(b),i.deleteShader(S),g=new oa(i,_),A=By(i,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(_,Ry)),I},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}var t_=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new Tu(e),t.set(e,s)),s}},Tu=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(n){return n===Xs||n===hr||n===dr}function s_(n,e,t,s,i,a){let r=new za,o=new wu,l=new Set,c=[],h=new Map,d=s.logarithmicDepthBuffer,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,A,I,R,P,V){let L=R.fog,O=P.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||j,K),F=N&&N.mapping===ar?N.image.height:null,q=p[g.type];g.precision!==null&&(u=s.getMaxPrecision(g.precision),u!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ie=$!==void 0?$.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let xe,we,Be,Y;if(q){let pt=rs[q];xe=pt.vertexShader,we=pt.fragmentShader}else{xe=g.vertexShader,we=g.fragmentShader;let pt=o.getVertexShaderStage(g),at=o.getFragmentShaderStage(g);o.update(g,pt,at),Be=pt.id,Y=at.id}let ne=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),ze=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,Ze=!!g.map,vt=!!g.matcap,Ge=!!N,et=!!g.aoMap,ot=!!g.lightMap,he=!!g.bumpMap&&g.wireframe===!1,je=!!g.normalMap,Et=!!g.displacementMap,Jt=!!g.emissiveMap,ct=!!g.metalnessMap,Mt=!!g.roughnessMap,k=g.anisotropy>0,zt=g.clearcoat>0,it=g.dispersion>0,C=g.retroreflectivity>0,y=g.iridescence>0,G=g.sheen>0,B=g.transmission>0,W=k&&!!g.anisotropyMap,ae=zt&&!!g.clearcoatMap,oe=zt&&!!g.clearcoatNormalMap,te=zt&&!!g.clearcoatRoughnessMap,ee=y&&!!g.iridescenceMap,ue=y&&!!g.iridescenceThicknessMap,Te=G&&!!g.sheenColorMap,de=G&&!!g.sheenRoughnessMap,fe=!!g.specularMap,Ce=!!g.specularColorMap,De=!!g.specularIntensityMap,We=B&&!!g.transmissionMap,D=B&&!!g.thicknessMap,ge=!!g.gradientMap,J=!!g.alphaMap,ce=g.alphaTest>0,ve=!!g.alphaHash,re=!!g.extensions,Ue=$n;g.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let Le={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:xe,fragmentShader:we,defines:g.defines,customVertexShaderID:Be,customFragmentShaderID:Y,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:ze,instancingColor:ze&&P.instanceColor!==null,instancingMorph:ze&&P.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ze,matcap:vt,envMap:Ge,envMapMode:Ge&&N.mapping,envMapCubeUVHeight:F,aoMap:et,lightMap:ot,bumpMap:he,normalMap:je,displacementMap:Et,emissiveMap:Jt,normalMapObjectSpace:je&&g.normalMapType===fd,normalMapTangentSpace:je&&g.normalMapType===eu,packedNormalMap:je&&g.normalMapType===eu&&n_(g.normalMap.format),metalnessMap:ct,roughnessMap:Mt,anisotropy:k,anisotropyMap:W,clearcoat:zt,clearcoatMap:ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:te,dispersion:it,retroreflection:C,iridescence:y,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:G,sheenColorMap:Te,sheenRoughnessMap:de,specularMap:fe,specularColorMap:Ce,specularIntensityMap:De,transmission:B,transmissionMap:We,thicknessMap:D,gradientMap:ge,opaque:g.transparent===!1&&g.blending===ta&&g.alphaToCoverage===!1,alphaMap:J,alphaTest:ce,alphaHash:ve,combine:g.combine,mapUv:Ze&&v(g.map.channel),aoMapUv:et&&v(g.aoMap.channel),lightMapUv:ot&&v(g.lightMap.channel),bumpMapUv:he&&v(g.bumpMap.channel),normalMapUv:je&&v(g.normalMap.channel),displacementMapUv:Et&&v(g.displacementMap.channel),emissiveMapUv:Jt&&v(g.emissiveMap.channel),metalnessMapUv:ct&&v(g.metalnessMap.channel),roughnessMapUv:Mt&&v(g.roughnessMap.channel),anisotropyMapUv:W&&v(g.anisotropyMap.channel),clearcoatMapUv:ae&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:de&&v(g.sheenRoughnessMap.channel),specularMapUv:fe&&v(g.specularMap.channel),specularColorMapUv:Ce&&v(g.specularColorMap.channel),specularIntensityMapUv:De&&v(g.specularIntensityMap.channel),transmissionMapUv:We&&v(g.transmissionMap.channel),thicknessMapUv:D&&v(g.thicknessMap.channel),alphaMapUv:J&&v(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(je||k),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Ze||J),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&je===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:le,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ze&&g.map.isVideoTexture===!0&&Je.getTransfer(g.map.colorSpace)===st,decodeVideoTextureEmissive:Jt&&g.emissiveMap.isVideoTexture===!0&&Je.getTransfer(g.emissiveMap.colorSpace)===st,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Mn,flipSided:g.side===$t,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:re&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&g.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function f(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)A.push(I),A.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(A,g),T(A,g),A.push(n.outputColorSpace)),A.push(g.customProgramCacheKey),A.join()}function m(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapCubeUVHeight),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.morphAttributeCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbes),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function T(g,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.retroreflection&&r.enable(24),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),A.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function E(g){let A=p[g.type],I;if(A){let R=rs[A];I=bs.clone(R.uniforms)}else I=g.uniforms;return I}function x(g,A){let I=h.get(A);return I!==void 0?++I.usedTimes:(I=new e_(n,A,g,i),c.push(I),h.set(A,I)),I}function b(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:E,acquireProgram:x,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function i_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function s(r){n.delete(r)}function i(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:s,update:i,dispose:a}}function a_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xd(){let n=[],e=0,t=[],s=[],i=[];function a(){e=0,t.length=0,s.length=0,i.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,_,f,m){let T=n[e];return T===void 0?(T={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:m},n[e]=T):(T.id=u.id,T.object=u,T.geometry=p,T.material=v,T.materialVariant=r(u),T.groupOrder=_,T.renderOrder=u.renderOrder,T.z=f,T.group=m),e++,T}function l(u,p,v,_,f,m,T){T.reversedDepth===!0&&(f=-f);let E=o(u,p,v,_,f,m);v.transmission>0?s.push(E):v.transparent===!0?i.push(E):t.push(E)}function c(u,p,v,_,f,m){let T=o(u,p,v,_,f,m);v.transmission>0?s.unshift(T):v.transparent===!0?i.unshift(T):t.unshift(T)}function h(u,p){t.length>1&&t.sort(u||a_),s.length>1&&s.sort(p||Zd),i.length>1&&i.sort(p||Zd)}function d(){for(let u=e,p=n.length;u<p;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:s,transparent:i,init:a,push:l,unshift:c,finish:d,sort:h}}function r_(){let n=new WeakMap;function e(s,i){let a=n.get(s),r;return a===void 0?(r=new Xd,n.set(s,[r])):i>=a.length?(r=new Xd,a.push(r)):r=a[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function o_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ke};break;case"SpotLight":t={position:new H,direction:new H,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function l_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var c_=0;function u_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h_(n){let e=new o_,t=l_(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new H);let i=new H,a=new wt,r=new wt;function o(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let p=0,v=0,_=0,f=0,m=0,T=0,E=0,x=0,b=0,S=0,w=0,g=0,A=0,I=0;c.sort(u_);for(let P=0,V=c.length;P<V;P++){let L=c[P],O=L.color,j=L.intensity,K=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xs?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*j,d+=O.g*j,u+=O.b*j;else if(L.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(L.sh.coefficients[F],j);I++}else if(L.isSunLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,$=t.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),s.sunShadow[v]=$,s.sunShadowMap[v]=N;let ie=q.getViewportCount();for(let le=0;le<ie;le++)s.sunShadowMatrix[_+le]=q.getMatrix(le),s.sunShadowCascade[_+le]=q._cascadeData[le];_+=ie,v++}s.sun[p]=F,p++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,$=t.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,s.directionalShadow[f]=$,s.directionalShadowMap[f]=N,s.directionalShadowMatrix[f]=L.shadow.matrix,b++}s.directional[f]=F,f++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(O).multiplyScalar(j),F.distance=K,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,s.spot[T]=F;let q=L.shadow;if(L.map&&(s.spotLightMap[g]=L.map,g++,q.updateMatrices(L),L.castShadow&&A++),s.spotLightMatrix[T]=q.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,s.spotShadow[T]=$,s.spotShadowMap[T]=N,w++}T++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(O).multiplyScalar(j),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),s.rectArea[E]=F,E++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let q=L.shadow,$=t.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,s.pointShadow[m]=$,s.pointShadowMap[m]=N,s.pointShadowMatrix[m]=L.shadow.matrix,S++}s.point[m]=F,m++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(j),F.groundColor.copy(L.groundColor).multiplyScalar(j),s.hemi[x]=F,x++}}E>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2):(s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=u;let R=s.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==T||R.rectAreaLength!==E||R.hemiLength!==x||R.numSunShadows!==v||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==w||R.numSpotMaps!==g||R.numLightProbes!==I)&&(s.sun.length=p,s.directional.length=f,s.spot.length=T,s.rectArea.length=E,s.point.length=m,s.hemi.length=x,s.sunShadow.length=v,s.sunShadowMap.length=v,s.sunShadowMatrix.length=_,s.sunShadowCascade.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.directionalShadowMatrix.length=b,s.pointShadow.length=S,s.pointShadowMap.length=S,s.pointShadowMatrix.length=S,s.spotShadow.length=w,s.spotShadowMap.length=w,s.spotLightMatrix.length=w+g-A,s.spotLightMap.length=g,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=I,R.sunLength=p,R.directionalLength=f,R.pointLength=m,R.spotLength=T,R.rectAreaLength=E,R.hemiLength=x,R.numSunShadows=v,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=w,R.numSpotMaps=g,R.numLightProbes=I,s.version=c_++)}function l(c,h){let d=0,u=0,p=0,v=0,_=0,f=0,m=h.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let x=c[T];if(x.isSunLight){let b=s.sun[d];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let b=s.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(x.isSpotLight){let b=s.spot[v];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),v++}else if(x.isRectAreaLight){let b=s.rectArea[_];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),_++}else if(x.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let b=s.hemi[f];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:s}}function Yd(n){let e=new h_(n),t=[],s=[],i=[];function a(u){d.camera=u,t.length=0,s.length=0,i.length=0}function r(u){t.push(u)}function o(u){s.push(u)}function l(u){i.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:s,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function d_(n){let e=new WeakMap;function t(i,a=0){let r=e.get(i),o;return r===void 0?(o=new Yd(n),e.set(i,[o])):a>=r.length?(o=new Yd(n),r.push(o)):o=r[a],o}function s(){e=new WeakMap}return{get:t,dispose:s}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,m_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],g_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Jd=new wt,fr=new H,yu=new H;function v_(n,e,t){let s=new Wa,i=new Oe,a=new Oe,r=new St,o=new Po,l=new Lo,c={},h=t.maxTextureSize,d={[Ws]:$t,[$t]:Ws,[Mn]:Mn},u=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:p_,fragmentShader:f_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ut;v.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let m=this.type;this.render=function(S,w,g){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===$h&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let A=n.getRenderTarget(),I=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ln),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let V=m!==this.type;V&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=S.length;L<O;L++){let j=S[L],K=j.shadow;if(K===void 0){He("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let N=K.getFrameExtents();i.multiply(N),a.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/N.x),i.x=a.x*N.x,K.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/N.y),i.y=a.y*N.y,K.mapSize.y=a.y));let F=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=F,K.map===null||V===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ea){if(j.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Tt(i.x,i.y,{format:Xs,type:kt,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new zs(i.x,i.y,Zn),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=ts,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ht,K.map.depthTexture.magFilter=Ht}else j.isPointLight?(K.map=new kl(i.x),K.map.depthTexture=new Io(i.x,qn)):(K.map=new Tt(i.x,i.y),K.map.depthTexture=new zs(i.x,i.y,qn)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=ts,this.type===ja?(K.map.depthTexture.compareFunction=F?Ll:Pl,K.map.depthTexture.minFilter=Wt,K.map.depthTexture.magFilter=Wt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ht,K.map.depthTexture.magFilter=Ht);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);let q=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,g);for(let $=0;$<q;$++){let ie=K.getCamera($);if(j.isPointLight){let le=K.camera,xe=K.matrix,we=j.distance||le.far;we!==le.far&&(le.far=we,le.updateProjectionMatrix()),fr.setFromMatrixPosition(j.matrixWorld),le.position.copy(fr),yu.copy(le.position),yu.add(m_[$]),le.up.copy(g_[$]),le.lookAt(yu),le.updateMatrixWorld(),xe.makeTranslation(-fr.x,-fr.y,-fr.z),Jd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Jd,le.coordinateSystem,le.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,$),n.clear();else{$===0&&(n.setRenderTarget(K.map),n.clear());let le=K.getViewport($);r.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),P.viewport(r)}s=K.getFrustum($),x(w,g,ie,j,this.type)}K.isPointLightShadow!==!0&&this.type===ea&&T(K,g),K.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(A,I,R)};function T(S,w){let g=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Tt(i.x,i.y,{format:Xs,type:kt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,g,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,g,p,_,null)}function E(S,w,g,A){let I=null,R=g.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)I=R;else if(I=g.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=I.uuid,V=w.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let O=L[V];O===void 0&&(O=I.clone(),L[V]=O,w.addEventListener("dispose",b)),I=O}if(I.visible=w.visible,I.wireframe=w.wireframe,A===ea?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:d[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,g.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=n.properties.get(I);P.light=g}return I}function x(S,w,g,A,I){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ea)&&(!S.frustumCulled||S.intersectsFrustum(s))){S.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,S.matrixWorld);let V=e.update(S),L=S.material;if(Array.isArray(L)){let O=V.groups;for(let j=0,K=O.length;j<K;j++){let N=O[j],F=L[N.materialIndex];if(F&&F.visible){let q=E(S,F,A,I);S.onBeforeShadow(n,S,w,g,V,q,N),n.renderBufferDirect(g,null,V,q,S,N),S.onAfterShadow(n,S,w,g,V,q,N)}}}else if(L.visible){let O=E(S,L,A,I);S.onBeforeShadow(n,S,w,g,V,O,null),n.renderBufferDirect(g,null,V,O,S,null),S.onAfterShadow(n,S,w,g,V,O,null)}}let P=S.children;for(let V=0,L=P.length;V<L;V++)x(P[V],w,g,A,I)}function b(S){S.target.removeEventListener("dispose",b);for(let g in c){let A=c[g],I=S.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function y_(n,e){function t(){let D=!1,ge=new St,J=null,ce=new St(0,0,0,0);return{setMask:function(ve){J!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),J=ve)},setLocked:function(ve){D=ve},setClear:function(ve,re,Ue,Le,pt){pt===!0&&(ve*=Le,re*=Le,Ue*=Le),ge.set(ve,re,Ue,Le),ce.equals(ge)===!1&&(n.clearColor(ve,re,Ue,Le),ce.copy(ge))},reset:function(){D=!1,J=null,ce.set(-1,0,0,0)}}}function s(){let D=!1,ge=!1,J=null,ce=null,ve=null;return{setReversed:function(re){if(ge!==re){let Ue=e.get("EXT_clip_control");re?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ge=re;let Le=ve;ve=null,this.setClear(Le)}},getReversed:function(){return ge},setTest:function(re){re?ne(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(re){J!==re&&!D&&(n.depthMask(re),J=re)},setFunc:function(re){if(ge&&(re=Ad[re]),ce!==re){switch(re){case mo:n.depthFunc(n.NEVER);break;case go:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case yo:n.depthFunc(n.EQUAL);break;case _o:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=re}},setLocked:function(re){D=re},setClear:function(re){ve!==re&&(ve=re,ge&&(re=1-re),n.clearDepth(re))},reset:function(){D=!1,J=null,ce=null,ve=null,ge=!1}}}function i(){let D=!1,ge=null,J=null,ce=null,ve=null,re=null,Ue=null,Le=null,pt=null;return{setTest:function(at){D||(at?ne(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(at){ge!==at&&!D&&(n.stencilMask(at),ge=at)},setFunc:function(at,On,Jn){(J!==at||ce!==On||ve!==Jn)&&(n.stencilFunc(at,On,Jn),J=at,ce=On,ve=Jn)},setOp:function(at,On,Jn){(re!==at||Ue!==On||Le!==Jn)&&(n.stencilOp(at,On,Jn),re=at,Ue=On,Le=Jn)},setLocked:function(at){D=at},setClear:function(at){pt!==at&&(n.clearStencil(at),pt=at)},reset:function(){D=!1,ge=null,J=null,ce=null,ve=null,re=null,Ue=null,Le=null,pt=null}}}let a=new t,r=new s,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],_=null,f=!1,m=null,T=null,E=null,x=null,b=null,S=null,w=null,g=new ke(0,0,0),A=0,I=!1,R=null,P=null,V=null,L=null,O=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,N=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),K=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),K=N>=2);let q=null,$={},ie=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),xe=new St().fromArray(ie),we=new St().fromArray(le);function Be(D,ge,J,ce){let ve=new Uint8Array(4),re=n.createTexture();n.bindTexture(D,re),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<J;Ue++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(ge+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return re}let Y={};Y[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),r.setFunc($i),he(!1),je(zc),ne(n.CULL_FACE),et(Ln);function ne(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Me(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function ze(D,ge){return u[D]!==ge?(n.bindFramebuffer(D,ge),u[D]=ge,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function pe(D,ge){let J=v,ce=!1;if(D){J=p.get(ge),J===void 0&&(J=[],p.set(ge,J));let ve=D.textures;if(J.length!==ve.length||J[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ue=ve.length;re<Ue;re++)J[re]=n.COLOR_ATTACHMENT0+re;J.length=ve.length,ce=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ce=!0);ce&&n.drawBuffers(J)}function Ze(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let vt={[fi]:n.FUNC_ADD,[Zh]:n.FUNC_SUBTRACT,[Xh]:n.FUNC_REVERSE_SUBTRACT};vt[Yh]=n.MIN,vt[Jh]=n.MAX;let Ge={[Kh]:n.ZERO,[jh]:n.ONE,[Qh]:n.SRC_COLOR,[Gc]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[td]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[Wc]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[rd]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function et(D,ge,J,ce,ve,re,Ue,Le,pt,at){if(D===Ln){f===!0&&(Me(n.BLEND),f=!1);return}if(f===!1&&(ne(n.BLEND),f=!0),D!==qh){if(D!==m||at!==I){if((T!==fi||b!==fi)&&(n.blendEquation(n.FUNC_ADD),T=fi,b=fi),at)switch(D){case ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}E=null,x=null,S=null,w=null,g.set(0,0,0),A=0,m=D,I=at}return}ve=ve||ge,re=re||J,Ue=Ue||ce,(ge!==T||ve!==b)&&(n.blendEquationSeparate(vt[ge],vt[ve]),T=ge,b=ve),(J!==E||ce!==x||re!==S||Ue!==w)&&(n.blendFuncSeparate(Ge[J],Ge[ce],Ge[re],Ge[Ue]),E=J,x=ce,S=re,w=Ue),(Le.equals(g)===!1||pt!==A)&&(n.blendColor(Le.r,Le.g,Le.b,pt),g.copy(Le),A=pt),m=D,I=!1}function ot(D,ge){D.side===Mn?Me(n.CULL_FACE):ne(n.CULL_FACE);let J=D.side===$t;ge&&(J=!J),he(J),D.blending===ta&&D.transparent===!1?et(Ln):et(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let ce=D.stencilWrite;o.setTest(ce),ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Jt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function je(D){D!==Gh?(ne(n.CULL_FACE),D!==P&&(D===zc?n.cullFace(n.BACK):D===Wh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),P=D}function Et(D){D!==V&&(K&&n.lineWidth(D),V=D)}function Jt(D,ge,J){D?(ne(n.POLYGON_OFFSET_FILL),(L!==ge||O!==J)&&(L=ge,O=J,r.getReversed()&&(ge=-ge),n.polygonOffset(ge,J))):Me(n.POLYGON_OFFSET_FILL)}function ct(D){D?ne(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function Mt(D){D===void 0&&(D=n.TEXTURE0+j-1),q!==D&&(n.activeTexture(D),q=D)}function k(D,ge,J){J===void 0&&(q===null?J=n.TEXTURE0+j-1:J=q);let ce=$[J];ce===void 0&&(ce={type:void 0,texture:void 0},$[J]=ce),(ce.type!==D||ce.texture!==ge)&&(q!==J&&(n.activeTexture(J),q=J),n.bindTexture(D,ge||Y[D]),ce.type=D,ce.texture=ge)}function zt(){let D=$[q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function y(){try{n.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function G(){try{n.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function B(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function W(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function ae(){try{n.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function oe(){try{n.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function te(){try{n.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ee(){try{n.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function ue(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function Te(D,ge){d[D]!==ge&&(n.pixelStorei(D,ge),d[D]=ge)}function de(D){xe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),xe.copy(D))}function fe(D){we.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),we.copy(D))}function Ce(D,ge){let J=c.get(ge);J===void 0&&(J=new WeakMap,c.set(ge,J));let ce=J.get(D);ce===void 0&&(ce=n.getUniformBlockIndex(ge,D.name),J.set(D,ce))}function De(D,ge){let ce=c.get(ge).get(D);l.get(ge)!==ce&&(n.uniformBlockBinding(ge,ce,D.__bindingPointIndex),l.set(ge,ce))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,$={},u={},p=new WeakMap,v=[],_=null,f=!1,m=null,T=null,E=null,x=null,b=null,S=null,w=null,g=new ke(0,0,0),A=0,I=!1,R=null,P=null,V=null,L=null,O=null,xe.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ne,disable:Me,bindFramebuffer:ze,drawBuffers:pe,useProgram:Ze,setBlending:et,setMaterial:ot,setFlipSided:he,setCullFace:je,setLineWidth:Et,setPolygonOffset:Jt,setScissorTest:ct,activeTexture:Mt,bindTexture:k,unbindTexture:zt,compressedTexImage2D:it,compressedTexImage3D:C,texImage2D:te,texImage3D:ee,pixelStorei:Te,getParameter:ue,updateUBOMapping:Ce,uniformBlockBinding:De,texStorage2D:ae,texStorage3D:oe,texSubImage2D:y,texSubImage3D:G,compressedTexSubImage2D:B,compressedTexSubImage3D:W,scissor:de,viewport:fe,reset:We}}function __(n,e,t,s,i,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,u,p=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return v?new OffscreenCanvas(C,y):Oa("canvas")}function f(C,y,G){let B=1,W=it(C);if((W.width>G||W.height>G)&&(B=G/Math.max(W.width,W.height)),B<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(B*W.width),oe=Math.floor(B*W.height);u===void 0&&(u=_(ae,oe));let te=y?_(ae,oe):u;return te.width=ae,te.height=oe,te.getContext("2d").drawImage(C,0,0,ae,oe),He("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+ae+"x"+oe+")."),te}else return"data"in C&&He("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),C;return C}function m(C){return C.generateMipmaps}function T(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,y,G,B,W,ae=!1){if(C!==null){if(n[C]!==void 0)return n[C];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;B&&(oe=e.get("EXT_texture_norm16"),oe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=y;if(y===n.RED&&(G===n.FLOAT&&(te=n.R32F),G===n.HALF_FLOAT&&(te=n.R16F),G===n.UNSIGNED_BYTE&&(te=n.R8),G===n.UNSIGNED_SHORT&&oe&&(te=oe.R16_EXT),G===n.SHORT&&oe&&(te=oe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.R8UI),G===n.UNSIGNED_SHORT&&(te=n.R16UI),G===n.UNSIGNED_INT&&(te=n.R32UI),G===n.BYTE&&(te=n.R8I),G===n.SHORT&&(te=n.R16I),G===n.INT&&(te=n.R32I)),y===n.RG&&(G===n.FLOAT&&(te=n.RG32F),G===n.HALF_FLOAT&&(te=n.RG16F),G===n.UNSIGNED_BYTE&&(te=n.RG8),G===n.UNSIGNED_SHORT&&oe&&(te=oe.RG16_EXT),G===n.SHORT&&oe&&(te=oe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.RG8UI),G===n.UNSIGNED_SHORT&&(te=n.RG16UI),G===n.UNSIGNED_INT&&(te=n.RG32UI),G===n.BYTE&&(te=n.RG8I),G===n.SHORT&&(te=n.RG16I),G===n.INT&&(te=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.RGB8UI),G===n.UNSIGNED_SHORT&&(te=n.RGB16UI),G===n.UNSIGNED_INT&&(te=n.RGB32UI),G===n.BYTE&&(te=n.RGB8I),G===n.SHORT&&(te=n.RGB16I),G===n.INT&&(te=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),G===n.UNSIGNED_INT&&(te=n.RGBA32UI),G===n.BYTE&&(te=n.RGBA8I),G===n.SHORT&&(te=n.RGBA16I),G===n.INT&&(te=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&oe&&(te=oe.RGB16_EXT),G===n.SHORT&&oe&&(te=oe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),y===n.RGBA){let ee=ae?ka:Je.getTransfer(W);G===n.FLOAT&&(te=n.RGBA32F),G===n.HALF_FLOAT&&(te=n.RGBA16F),G===n.UNSIGNED_BYTE&&(te=ee===st?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&oe&&(te=oe.RGBA16_EXT),G===n.SHORT&&oe&&(te=oe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(C,y){let G;return C?y===null||y===qn||y===sa?G=n.DEPTH24_STENCIL8:y===Zn?G=n.DEPTH32F_STENCIL8:y===na&&(G=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qn||y===sa?G=n.DEPTH_COMPONENT24:y===Zn?G=n.DEPTH_COMPONENT32F:y===na&&(G=n.DEPTH_COMPONENT16),G}function S(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ht&&C.minFilter!==Wt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function w(C){let y=C.target;y.removeEventListener("dispose",w),A(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function g(C){let y=C.target;y.removeEventListener("dispose",g),R(y)}function A(C){let y=s.get(C);if(y.__webglInit===void 0)return;let G=C.source,B=p.get(G);if(B){let W=B[y.__cacheKey];W.usedTimes--,W.usedTimes===0&&I(C),Object.keys(B).length===0&&p.delete(G)}s.remove(C)}function I(C){let y=s.get(C);n.deleteTexture(y.__webglTexture);let G=C.source,B=p.get(G);delete B[y.__cacheKey],r.memory.textures--}function R(C){let y=s.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),s.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(y.__webglFramebuffer[B]))for(let W=0;W<y.__webglFramebuffer[B].length;W++)n.deleteFramebuffer(y.__webglFramebuffer[B][W]);else n.deleteFramebuffer(y.__webglFramebuffer[B]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[B])}else{if(Array.isArray(y.__webglFramebuffer))for(let B=0;B<y.__webglFramebuffer.length;B++)n.deleteFramebuffer(y.__webglFramebuffer[B]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let B=0;B<y.__webglColorRenderbuffer.length;B++)y.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[B]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=C.textures;for(let B=0,W=G.length;B<W;B++){let ae=s.get(G[B]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),r.memory.textures--),s.remove(G[B])}s.remove(C)}let P=0;function V(){P=0}function L(){return P}function O(C){P=C}function j(){let C=P;return C>=i.maxTextures&&He("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function K(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function N(C,y){let G=s.get(C);if(C.isVideoTexture&&k(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let B=C.image;if(B===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function F(C,y){let G=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Me(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function q(C,y){let G=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Me(G,C,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function $(C,y){let G=s.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){ze(G,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let ie={[So]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},le={[Ht]:n.NEAREST,[dd]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[Wt]:n.LINEAR,[Xo]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},xe={[gd]:n.NEVER,[bd]:n.ALWAYS,[vd]:n.LESS,[Pl]:n.LEQUAL,[yd]:n.EQUAL,[Ll]:n.GEQUAL,[_d]:n.GREATER,[xd]:n.NOTEQUAL};function we(C,y){if(y.type===Zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Wt||y.magFilter===Xo||y.magFilter===rr||y.magFilter===qs||y.minFilter===Wt||y.minFilter===Xo||y.minFilter===rr||y.minFilter===qs)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ie[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ie[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ie[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,xe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ht||y.minFilter!==rr&&y.minFilter!==qs||y.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||s.get(y).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),s.get(y).__currentAnisotropy=y.anisotropy}}}function Be(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",w));let B=y.source,W=p.get(B);W===void 0&&(W={},p.set(B,W));let ae=K(y);if(ae!==C.__cacheKey){W[ae]===void 0&&(W[ae]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),W[ae].usedTimes++;let oe=W[C.__cacheKey];oe!==void 0&&(W[C.__cacheKey].usedTimes--,oe.usedTimes===0&&I(y)),C.__cacheKey=ae,C.__webglTexture=W[ae].texture}return G}function Y(C,y,G){return Math.floor(Math.floor(C/G)/y)}function ne(C,y,G,B){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,B,y.data);else{ae.sort((Te,de)=>Te.start-de.start);let oe=0;for(let Te=1;Te<ae.length;Te++){let de=ae[oe],fe=ae[Te],Ce=de.start+de.count,De=Y(fe.start,y.width,4),We=Y(de.start,y.width,4);fe.start<=Ce+1&&De===We&&Y(fe.start+fe.count-1,y.width,4)===De?de.count=Math.max(de.count,fe.start+fe.count-de.start):(++oe,ae[oe]=fe)}ae.length=oe+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Te=0,de=ae.length;Te<de;Te++){let fe=ae[Te],Ce=Math.floor(fe.start/4),De=Math.ceil(fe.count/4),We=Ce%y.width,D=Math.floor(Ce/y.width),ge=De,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,We),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,We,D,ge,J,G,B,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Me(C,y,G){let B=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(B=n.TEXTURE_3D);let W=Be(C,y),ae=y.source;t.bindTexture(B,C.__webglTexture,n.TEXTURE0+G);let oe=s.get(ae);if(ae.version!==oe.__version||W===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let J=Je.getPrimaries(Je.workingColorSpace),ce=y.colorSpace===xs?null:Je.getPrimaries(y.colorSpace),ve=y.colorSpace===xs||J===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=f(y.image,!1,i.maxTextureSize);ee=zt(y,ee);let ue=a.convert(y.format,y.colorSpace),Te=a.convert(y.type),de=x(y.internalFormat,ue,Te,y.normalized,y.colorSpace,y.isVideoTexture);we(B,y);let fe,Ce=y.mipmaps,De=y.isVideoTexture!==!0,We=oe.__version===void 0||W===!0,D=ae.dataReady,ge=S(y,ee);if(y.isDepthTexture)de=b(y.format===Zs,y.type),We&&(De?t.texStorage2D(n.TEXTURE_2D,1,de,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,de,ee.width,ee.height,0,ue,Te,null));else if(y.isDataTexture)if(Ce.length>0){De&&We&&t.texStorage2D(n.TEXTURE_2D,ge,de,Ce[0].width,Ce[0].height);for(let J=0,ce=Ce.length;J<ce;J++)fe=Ce[J],De?D&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,ue,Te,fe.data):t.texImage2D(n.TEXTURE_2D,J,de,fe.width,fe.height,0,ue,Te,fe.data);y.generateMipmaps=!1}else De?(We&&t.texStorage2D(n.TEXTURE_2D,ge,de,ee.width,ee.height),D&&ne(y,ee,ue,Te)):t.texImage2D(n.TEXTURE_2D,0,de,ee.width,ee.height,0,ue,Te,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){De&&We&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,de,Ce[0].width,Ce[0].height,ee.depth);for(let J=0,ce=Ce.length;J<ce;J++)if(fe=Ce[J],y.format!==Nn)if(ue!==null)if(De){if(D)if(y.layerUpdates.size>0){let ve=ou(fe.width,fe.height,y.format,y.type);for(let re of y.layerUpdates){let Ue=fe.data.subarray(re*ve/fe.data.BYTES_PER_ELEMENT,(re+1)*ve/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,re,fe.width,fe.height,1,ue,Ue)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,ee.depth,ue,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,de,fe.width,fe.height,ee.depth,0,fe.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,ee.depth,ue,Te,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,de,fe.width,fe.height,ee.depth,0,ue,Te,fe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{De&&We&&t.texStorage2D(n.TEXTURE_2D,ge,de,Ce[0].width,Ce[0].height);for(let J=0,ce=Ce.length;J<ce;J++)fe=Ce[J],y.format!==Nn?ue!==null?De?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,J,de,fe.width,fe.height,0,fe.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?D&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,ue,Te,fe.data):t.texImage2D(n.TEXTURE_2D,J,de,fe.width,fe.height,0,ue,Te,fe.data)}else if(y.isDataArrayTexture)if(De){if(We&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,de,ee.width,ee.height,ee.depth),D)if(y.layerUpdates.size>0){let J=ou(ee.width,ee.height,y.format,y.type);for(let ce of y.layerUpdates){let ve=ee.data.subarray(ce*J/ee.data.BYTES_PER_ELEMENT,(ce+1)*J/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,ee.width,ee.height,1,ue,Te,ve)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Te,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,ee.width,ee.height,ee.depth,0,ue,Te,ee.data);else if(y.isData3DTexture)De?(We&&t.texStorage3D(n.TEXTURE_3D,ge,de,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Te,ee.data)):t.texImage3D(n.TEXTURE_3D,0,de,ee.width,ee.height,ee.depth,0,ue,Te,ee.data);else if(y.isFramebufferTexture){if(We)if(De)t.texStorage2D(n.TEXTURE_2D,ge,de,ee.width,ee.height);else{let J=ee.width,ce=ee.height;for(let ve=0;ve<ge;ve++)t.texImage2D(n.TEXTURE_2D,ve,de,J,ce,0,ue,Te,null),J>>=1,ce>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ee.parentNode!==J){J.appendChild(ee),d.add(y),J.onpaint=ce=>{let ve=ce.changedElements;for(let re of d)ve.includes(re.image)&&(re.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let ve=n.RGBA,re=n.RGBA,Ue=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ve,re,Ue,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(De&&We){let J=it(Ce[0]);t.texStorage2D(n.TEXTURE_2D,ge,de,J.width,J.height)}for(let J=0,ce=Ce.length;J<ce;J++)fe=Ce[J],De?D&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ue,Te,fe):t.texImage2D(n.TEXTURE_2D,J,de,ue,Te,fe);y.generateMipmaps=!1}else if(De){if(We){let J=it(ee);t.texStorage2D(n.TEXTURE_2D,ge,de,J.width,J.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Te,ee)}else t.texImage2D(n.TEXTURE_2D,0,de,ue,Te,ee);m(y)&&T(B),oe.__version=ae.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ze(C,y,G){if(y.image.length!==6)return;let B=Be(C,y),W=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ae=s.get(W);if(W.version!==ae.__version||B===!0){t.activeTexture(n.TEXTURE0+G);let oe=Je.getPrimaries(Je.workingColorSpace),te=y.colorSpace===xs?null:Je.getPrimaries(y.colorSpace),ee=y.colorSpace===xs||oe===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=y.isCompressedTexture||y.image[0].isCompressedTexture,Te=y.image[0]&&y.image[0].isDataTexture,de=[];for(let re=0;re<6;re++)!ue&&!Te?de[re]=f(y.image[re],!0,i.maxCubemapSize):de[re]=Te?y.image[re].image:y.image[re],de[re]=zt(y,de[re]);let fe=de[0],Ce=a.convert(y.format,y.colorSpace),De=a.convert(y.type),We=x(y.internalFormat,Ce,De,y.normalized,y.colorSpace),D=y.isVideoTexture!==!0,ge=ae.__version===void 0||B===!0,J=W.dataReady,ce=S(y,fe);we(n.TEXTURE_CUBE_MAP,y);let ve;if(ue){D&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,We,fe.width,fe.height);for(let re=0;re<6;re++){ve=de[re].mipmaps;for(let Ue=0;Ue<ve.length;Ue++){let Le=ve[Ue];y.format!==Nn?Ce!==null?D?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,0,0,Le.width,Le.height,Ce,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,We,Le.width,Le.height,0,Le.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,0,0,Le.width,Le.height,Ce,De,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,We,Le.width,Le.height,0,Ce,De,Le.data)}}}else{if(ve=y.mipmaps,D&&ge){ve.length>0&&ce++;let re=it(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,We,re.width,re.height)}for(let re=0;re<6;re++)if(Te){D?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,de[re].width,de[re].height,Ce,De,de[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,We,de[re].width,de[re].height,0,Ce,De,de[re].data);for(let Ue=0;Ue<ve.length;Ue++){let pt=ve[Ue].image[re].image;D?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,0,0,pt.width,pt.height,Ce,De,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,We,pt.width,pt.height,0,Ce,De,pt.data)}}else{D?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ce,De,de[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,We,Ce,De,de[re]);for(let Ue=0;Ue<ve.length;Ue++){let Le=ve[Ue];D?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,0,0,Ce,De,Le.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,We,Ce,De,Le.image[re])}}}m(y)&&T(n.TEXTURE_CUBE_MAP),ae.__version=W.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pe(C,y,G,B,W,ae){let oe=a.convert(G.format,G.colorSpace),te=a.convert(G.type),ee=x(G.internalFormat,oe,te,G.normalized,G.colorSpace),ue=s.get(y),Te=s.get(G);if(Te.__renderTarget=y,!ue.__hasExternalTextures){let de=Math.max(1,y.width>>ae),fe=Math.max(1,y.height>>ae);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,ae,ee,de,fe,y.depth,0,oe,te,null):t.texImage2D(W,ae,ee,de,fe,0,oe,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Mt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,W,Te.__webglTexture,0,ct(y)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,W,Te.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(C,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let B=y.depthTexture,W=B&&B.isDepthTexture?B.type:null,ae=b(y.stencilBuffer,W),oe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(y),ae,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(y),ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ae,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,C)}else{let B=y.textures;for(let W=0;W<B.length;W++){let ae=B[W],oe=a.convert(ae.format,ae.colorSpace),te=a.convert(ae.type),ee=x(ae.internalFormat,oe,te,ae.normalized,ae.colorSpace);Mt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(y),ee,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(y),ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ee,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(C,y,G){let B=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=s.get(y.depthTexture);if(W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),B){if(W.__webglInit===void 0&&(W.__webglInit=!0,y.depthTexture.addEventListener("dispose",w)),W.__webglTexture===void 0){W.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),we(n.TEXTURE_CUBE_MAP,y.depthTexture);let ue=a.convert(y.depthTexture.format),Te=a.convert(y.depthTexture.type),de;y.depthTexture.format===ts?de=n.DEPTH_COMPONENT24:y.depthTexture.format===Zs&&(de=n.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,y.width,y.height,0,ue,Te,null)}}else N(y.depthTexture,0);let ae=W.__webglTexture,oe=ct(y),te=B?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ee=y.depthTexture.format===Zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ts)Mt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,te,ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ee,te,ae,0);else if(y.depthTexture.format===Zs)Mt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,te,ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ee,te,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(C){let y=s.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let B=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),B){let W=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,B.removeEventListener("dispose",W)};B.addEventListener("dispose",W),y.__depthDisposeCallback=W}y.__boundDepthTexture=B}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let B=0;B<6;B++)vt(y.__webglFramebuffer[B],C,B);else{let B=C.texture.mipmaps;B&&B.length>0?vt(y.__webglFramebuffer[0],C,0):vt(y.__webglFramebuffer,C,0)}else if(G){y.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[B]),y.__webglDepthbuffer[B]===void 0)y.__webglDepthbuffer[B]=n.createRenderbuffer(),Ze(y.__webglDepthbuffer[B],C,!1);else{let W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,ae)}}else{let B=C.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ze(y.__webglDepthbuffer,C,!1);else{let W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(C,y,G){let B=s.get(C);y!==void 0&&pe(B.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ge(C)}function ot(C){let y=C.texture,G=s.get(C),B=s.get(y);C.addEventListener("dispose",g);let W=C.textures,ae=C.isWebGLCubeRenderTarget===!0,oe=W.length>1;if(oe||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=y.version,r.memory.textures++),ae){G.__webglFramebuffer=[];for(let te=0;te<6;te++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[te]=[];for(let ee=0;ee<y.mipmaps.length;ee++)G.__webglFramebuffer[te][ee]=n.createFramebuffer()}else G.__webglFramebuffer[te]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let te=0;te<y.mipmaps.length;te++)G.__webglFramebuffer[te]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(oe)for(let te=0,ee=W.length;te<ee;te++){let ue=s.get(W[te]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&Mt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let te=0;te<W.length;te++){let ee=W[te];G.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[te]);let ue=a.convert(ee.format,ee.colorSpace),Te=a.convert(ee.type),de=x(ee.internalFormat,ue,Te,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),fe=ct(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,de,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,G.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),we(n.TEXTURE_CUBE_MAP,y);for(let te=0;te<6;te++)if(y.mipmaps&&y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)pe(G.__webglFramebuffer[te][ee],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ee);else pe(G.__webglFramebuffer[te],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(y)&&T(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let te=0,ee=W.length;te<ee;te++){let ue=W[te],Te=s.get(ue),de=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Te.__webglTexture),we(de,ue),pe(G.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+te,de,0),m(ue)&&T(de)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,B.__webglTexture),we(te,y),y.mipmaps&&y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)pe(G.__webglFramebuffer[ee],C,y,n.COLOR_ATTACHMENT0,te,ee);else pe(G.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,te,0);m(y)&&T(te),t.unbindTexture()}C.depthBuffer&&Ge(C)}function he(C){let y=C.textures;for(let G=0,B=y.length;G<B;G++){let W=y[G];if(m(W)){let ae=E(C),oe=s.get(W).__webglTexture;t.bindTexture(ae,oe),T(ae),t.unbindTexture()}}}let je=[],Et=[];function Jt(C){if(C.samples>0){if(Mt(C)===!1){let y=C.textures,G=C.width,B=C.height,W=n.COLOR_BUFFER_BIT,ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=s.get(C),te=y.length>1;if(te)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let ee=C.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ue]);let Te=s.get(y[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,G,B,0,0,G,B,W,n.NEAREST),l===!0&&(je.length=0,Et.length=0,je.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(je.push(ae),Et.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ue]);let Te=s.get(y[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ct(C){return Math.min(i.maxSamples,C.samples)}function Mt(C){let y=s.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function k(C){let y=r.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function zt(C,y){let G=C.colorSpace,B=C.format,W=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ua&&G!==xs&&(Je.getTransfer(G)===st?(B!==Nn||W!==wn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),y}function it(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=V,this.getTextureUnits=L,this.setTextureUnits=O,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=$,this.rebindTextures=et,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Mt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function x_(n,e){function t(s,i=xs){let a,r=Je.getTransfer(i);if(s===wn)return n.UNSIGNED_BYTE;if(s===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===Jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===Zc)return n.BYTE;if(s===Xc)return n.SHORT;if(s===na)return n.UNSIGNED_SHORT;if(s===Yo)return n.INT;if(s===qn)return n.UNSIGNED_INT;if(s===Zn)return n.FLOAT;if(s===kt)return n.HALF_FLOAT;if(s===Kc)return n.ALPHA;if(s===jc)return n.RGB;if(s===Nn)return n.RGBA;if(s===ts)return n.DEPTH_COMPONENT;if(s===Zs)return n.DEPTH_STENCIL;if(s===Qc)return n.RED;if(s===jo)return n.RED_INTEGER;if(s===Xs)return n.RG;if(s===Qo)return n.RG_INTEGER;if(s===el)return n.RGBA_INTEGER;if(s===or||s===lr||s===cr||s===ur)if(r===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===or)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===or)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===lr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===cr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ur)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===tl||s===nl||s===sl||s===il)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===tl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===nl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===al||s===rl||s===ol||s===ll||s===cl||s===hr||s===ul)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===al||s===rl)return r===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===ol)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(s===ll)return a.COMPRESSED_R11_EAC;if(s===cl)return a.COMPRESSED_SIGNED_R11_EAC;if(s===hr)return a.COMPRESSED_RG11_EAC;if(s===ul)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===hl||s===dl||s===pl||s===fl||s===ml||s===gl||s===vl||s===yl||s===_l||s===xl||s===bl||s===Sl||s===Ml||s===wl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===hl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===dl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===pl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===fl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ml)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===yl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_l)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Sl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ml)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Tl||s===Al||s===El)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Tl)return r===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Al)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===El)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Cl||s===Rl||s===dr||s===Il)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Cl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Rl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Il)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===sa?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:t}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new tt({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new ys(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends ns{constructor(e,t){super();let s=this,i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,v=null,_=typeof XRWebGLBinding<"u",f=new Au,m={},T=t.getContextAttributes(),E=null,x=null,b=[],S=[],w=new Oe,g=null,A=null,I=new en;I.viewport=new St;let R=new en;R.viewport=new St;let P=[I,R],V=new Wo,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=b[Y];return ne===void 0&&(ne=new Yi,b[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=b[Y];return ne===void 0&&(ne=new Yi,b[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=b[Y];return ne===void 0&&(ne=new Yi,b[Y]=ne),ne.getHandSpace()};function j(Y){let ne=S.indexOf(Y.inputSource);if(ne===-1)return;let Me=b[ne];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||r),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",N);for(let Y=0;Y<b.length;Y++){let ne=S[Y];ne!==null&&(S[Y]=null,b[Y].disconnect(ne))}L=null,O=null,f.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(E),p=null,u=null,d=null,i=null,x=null,Be.stop(),s.isPresenting=!1,e.setPixelRatio(g),e.setSize(w.width,w.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,s.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,s.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",K),i.addEventListener("inputsourceschange",N),T.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ze=null,pe=null;T.depth&&(pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=T.stencil?Zs:ts,ze=T.stencil?sa:qn);let Ze={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Ze),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Tt(u.textureWidth,u.textureHeight,{format:Nn,type:wn,depthTexture:new zs(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Tt(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Be.setContext(i),Be.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function N(Y){for(let ne=0;ne<Y.removed.length;ne++){let Me=Y.removed[ne],ze=S.indexOf(Me);ze>=0&&(S[ze]=null,b[ze].disconnect(Me))}for(let ne=0;ne<Y.added.length;ne++){let Me=Y.added[ne],ze=S.indexOf(Me);if(ze===-1){for(let Ze=0;Ze<b.length;Ze++)if(Ze>=S.length){S.push(Me),ze=Ze;break}else if(S[Ze]===null){S[Ze]=Me,ze=Ze;break}if(ze===-1)break}let pe=b[ze];pe&&pe.connect(Me)}}let F=new H,q=new H;function $(Y,ne,Me){F.setFromMatrixPosition(ne.matrixWorld),q.setFromMatrixPosition(Me.matrixWorld);let ze=F.distanceTo(q),pe=ne.projectionMatrix.elements,Ze=Me.projectionMatrix.elements,vt=pe[14]/(pe[10]-1),Ge=pe[14]/(pe[10]+1),et=(pe[9]+1)/pe[5],ot=(pe[9]-1)/pe[5],he=(pe[8]-1)/pe[0],je=(Ze[8]+1)/Ze[0],Et=vt*he,Jt=vt*je,ct=ze/(-he+je),Mt=ct*-he;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Mt),Y.translateZ(ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),pe[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let k=vt+ct,zt=Ge+ct,it=Et-Mt,C=Jt+(ze-Mt),y=et*Ge/zt*k,G=ot*Ge/zt*k;Y.projectionMatrix.makePerspective(it,C,y,G,k,zt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ie(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ne=Y.near,Me=Y.far;f.texture!==null&&(f.depthNear>0&&(ne=f.depthNear),f.depthFar>0&&(Me=f.depthFar)),V.near=R.near=I.near=ne,V.far=R.far=I.far=Me,(L!==V.near||O!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,O=V.far),V.layers.mask=Y.layers.mask|6,I.layers.mask=V.layers.mask&-5,R.layers.mask=V.layers.mask&-3;let ze=Y.parent,pe=V.cameras;ie(V,ze);for(let Ze=0;Ze<pe.length;Ze++)ie(pe[Ze],ze);pe.length===2?$(V,I,R):V.projectionMatrix.copy(I.projectionMatrix),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),le(Y,V,ze)};function le(Y,ne,Me){Me===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(Y){return m[Y]};let xe=null;function we(Y,ne){if(h=ne.getViewerPose(c||r),v=ne,h!==null){let Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ze=!1;Me.length!==V.cameras.length&&(V.cameras.length=0,ze=!0);for(let Ge=0;Ge<Me.length;Ge++){let et=Me[Ge],ot=null;if(p!==null)ot=p.getViewport(et);else{let je=d.getViewSubImage(u,et);ot=je.viewport,Ge===0&&(e.setRenderTargetTextures(x,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(x))}let he=P[Ge];he===void 0&&(he=new en,he.layers.enable(Ge),he.viewport=new St,P[Ge]=he),he.matrix.fromArray(et.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(et.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ot.x,ot.y,ot.width,ot.height),Ge===0&&(V.matrix.copy(he.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ze===!0&&V.cameras.push(he)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=s.getBinding();let Ge=d.getDepthInformation(Me[0]);Ge&&Ge.isValid&&Ge.texture&&f.init(Ge,i.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),d=s.getBinding();for(let Ge=0;Ge<Me.length;Ge++){let et=Me[Ge].camera;if(et){let ot=m[et];ot||(ot=new qa,m[et]=ot);let he=d.getCameraImage(et);ot.sourceTexture=he}}}}for(let Me=0;Me<b.length;Me++){let ze=S[Me],pe=b[Me];ze!==null&&pe!==void 0&&pe.update(ze,ne,c||r)}xe&&xe(Y,ne),ne.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ne}),v=null}let Be=new Kd;Be.setAnimationLoop(we),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},M_=new wt,sp=new qe;sp.set(-1,0,0,0,1,0,0,0,1);function w_(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function s(f,m){m.color.getRGB(f.fogColor.value,iu(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,T,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(f,m):m.isMeshLambertMaterial?(a(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(f,m),d(f,m)):m.isMeshPhongMaterial?(a(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,x)):m.isMeshMatcapMaterial?(a(f,m),v(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),_(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,T,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===$t&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===$t&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let T=e.get(m),E=T.envMap,x=T.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(sp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,T,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*T,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,T){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let T=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function T_(n,e,t,s){let i={},a={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let S=b.program;s.uniformBlockBinding(x,S)}function c(x,b){let S=i[x.id];S===void 0&&(f(x),S=h(x),i[x.id]=S,x.addEventListener("dispose",T));let w=b.program;s.updateUBOMapping(x,w);let g=e.render.frame;a[x.id]!==g&&(u(x),a[x.id]=g)}function h(x){let b=d();x.__bindingPointIndex=b;let S=n.createBuffer(),w=x.__size,g=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function d(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let b=i[x.id],S=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let g=0,A=S.length;g<A;g++){let I=S[g];if(Array.isArray(I))for(let R=0,P=I.length;R<P;R++)p(I[R],g,R,w);else p(I,g,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,b,S,w){if(_(x,b,S,w)===!0){let g=x.__offset,A=x.value;if(Array.isArray(A)){let I=0;for(let R=0;R<A.length;R++){let P=A[R],V=m(P);v(P,x.__data,I),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(A,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,x.__data)}}function v(x,b,S){typeof x=="number"||typeof x=="boolean"?b[0]=x:x.isMatrix3?(b[0]=x.elements[0],b[1]=x.elements[1],b[2]=x.elements[2],b[3]=0,b[4]=x.elements[3],b[5]=x.elements[4],b[6]=x.elements[5],b[7]=0,b[8]=x.elements[6],b[9]=x.elements[7],b[10]=x.elements[8],b[11]=0):ArrayBuffer.isView(x)?b.set(new x.constructor(x.buffer,x.byteOffset,b.length)):x.toArray(b,S)}function _(x,b,S,w){let g=x.value,A=b+"_"+S;if(w[A]===void 0)return typeof g=="number"||typeof g=="boolean"?w[A]=g:ArrayBuffer.isView(g)?w[A]=g.slice():w[A]=g.clone(),!0;{let I=w[A];if(typeof g=="number"||typeof g=="boolean"){if(I!==g)return w[A]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(I.equals(g)===!1)return I.copy(g),!0}}return!1}function f(x){let b=x.uniforms,S=0,w=16;for(let A=0,I=b.length;A<I;A++){let R=Array.isArray(b[A])?b[A]:[b[A]];for(let P=0,V=R.length;P<V;P++){let L=R[P],O=Array.isArray(L.value)?L.value:[L.value];for(let j=0,K=O.length;j<K;j++){let N=O[j],F=m(N),q=S%w,$=q%F.boundary,ie=q+$;S+=$,ie!==0&&w-ie<F.storage&&(S+=w-ie),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=F.storage}}}let g=S%w;return g>0&&(S+=w-g),x.__size=S,x.__cache={},this}function m(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):He("WebGLRenderer: Unsupported uniform value type.",x),b}function T(x){let b=x.target;b.removeEventListener("dispose",T);let S=r.indexOf(b.__bindingPointIndex);r.splice(S,1),n.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function E(){for(let x in i)n.deleteBuffer(i[x]);r=[],i={},a={}}return{bind:l,update:c,dispose:E}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function E_(){return as===null&&(as=new Co(A_,16,16,Xs,kt),as.name="DFG_LUT",as.minFilter=Wt,as.magFilter=Wt,as.wrapS=Qn,as.wrapT=Qn,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Fl=class{constructor(e={}){let{canvas:t=Md(),context:s=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=wn}=e;this.isWebGLRenderer=!0;let v;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=s.getContextAttributes().alpha}else v=r;let _=p,f=new Set([el,Qo,jo]),m=new Set([wn,qn,na,sa,Jo,Ko]),T=new Uint32Array(4),E=new Int32Array(4),x=new H,b=null,S=null,w=[],g=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,P=null,V=null,L=null,O=null;this._outputColorSpace=hn;let j=0,K=0,N=null,F=-1,q=null,$=new St,ie=new St,le=null,xe=new ke(0),we=0,Be=t.width,Y=t.height,ne=1,Me=null,ze=null,pe=new St(0,0,Be,Y),Ze=new St(0,0,Be,Y),vt=!1,Ge=new Wa,et=!1,ot=!1,he=new wt,je=new H,Et=new St,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Mt(){return N===null?ne:1}let k=s;function zt(M,U){return t.getContext(M,U)}let it,C,y,G,B,W,ae,oe,te,ee,ue,Te,de,fe,Ce,De,We,D,ge,J,ce,ve,re;try{let M={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",On,!1),k===null){let U="webgl2";if(k=zt(U,M),k===null)throw zt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(M){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",On,!1),$e("WebGLRenderer: "+M.message),M}function Ue(){it=new Dv(k),it.init(),ce=new x_(k,it),C=new wv(k,it,e,ce),y=new y_(k,it),C.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),V=k.createFramebuffer(),L=k.createFramebuffer(),O=k.createFramebuffer(),G=new Fv(k),B=new i_,W=new __(k,it,y,B,C,ce,G),ae=new Nv(I),oe=new Bm(k),ve=new Sv(k,oe),te=new Uv(k,oe,G,ve),ee=new Bv(k,te,oe,ve,G),D=new Ov(k,C,W),Ce=new Tv(B),ue=new s_(I,ae,it,C,ve,Ce),Te=new w_(I,B),de=new r_,fe=new d_(it),We=new bv(I,ae,y,ee,v,l),De=new v_(I,ee,C),re=new T_(k,G,C,y),ge=new Mv(k,it,G),J=new kv(k,it,G),G.programs=ue.programs,I.capabilities=C,I.extensions=it,I.properties=B,I.renderLists=de,I.shadowMap=De,I.state=y,I.info=G}_!==wn&&(A=new Vv(_,t.width,t.height,o,i,a));let Le=new Eu(I,k);this.xr=Le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=it.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=it.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(M){M!==void 0&&(ne=M,this.setSize(Be,Y,!1))},this.getSize=function(M){return M.set(Be,Y)},this.setSize=function(M,U,Q=!0){if(Le.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=M,Y=U,t.width=Math.floor(M*ne),t.height=Math.floor(U*ne),Q===!0&&(t.style.width=M+"px",t.style.height=U+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Be*ne,Y*ne).floor()},this.setDrawingBufferSize=function(M,U,Q){Be=M,Y=U,ne=Q,t.width=Math.floor(M*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(_===wn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy($)},this.getViewport=function(M){return M.copy(pe)},this.setViewport=function(M,U,Q,Z){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,U,Q,Z),y.viewport($.copy(pe).multiplyScalar(ne).round())},this.getScissor=function(M){return M.copy(Ze)},this.setScissor=function(M,U,Q,Z){M.isVector4?Ze.set(M.x,M.y,M.z,M.w):Ze.set(M,U,Q,Z),y.scissor(ie.copy(Ze).multiplyScalar(ne).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(M){y.setScissorTest(vt=M)},this.setOpaqueSort=function(M){Me=M},this.setTransparentSort=function(M){ze=M},this.getClearColor=function(M){return M.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,Q=!0){let Z=0;if(M){let X=!1;if(N!==null){let Se=N.texture.format;X=f.has(Se)}if(X){let Se=N.texture.type,Ee=m.has(Se),be=We.getClearColor(),Re=We.getClearAlpha(),Ne=be.r,Xe=be.g,Ke=be.b;Ee?(T[0]=Ne,T[1]=Xe,T[2]=Ke,T[3]=Re,k.clearBufferuiv(k.COLOR,0,T)):(E[0]=Ne,E[1]=Xe,E[2]=Ke,E[3]=Re,k.clearBufferiv(k.COLOR,0,E))}else Z|=k.COLOR_BUFFER_BIT}U&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),P=M},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",On,!1),We.dispose(),de.dispose(),fe.dispose(),B.dispose(),ae.dispose(),ee.dispose(),ve.dispose(),re.dispose(),ue.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",dh),Le.removeEventListener("sessionend",ph),oi.stop()};function pt(M){M.preventDefault(),nu("WebGLRenderer: Context Lost."),R=!0}function at(){nu("WebGLRenderer: Context Restored."),R=!1;let M=G.autoReset,U=De.enabled,Q=De.autoUpdate,Z=De.needsUpdate,X=De.type;Ue(),G.autoReset=M,De.enabled=U,De.autoUpdate=Q,De.needsUpdate=Z,De.type=X}function On(M){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jn(M){let U=M.target;U.removeEventListener("dispose",Jn),Df(U)}function Df(M){Uf(M),B.remove(M)}function Uf(M){let U=B.get(M).programs;U!==void 0&&(U.forEach(function(Q){ue.releaseProgram(Q)}),M.isShaderMaterial&&ue.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,Q,Z,X,Se){U===null&&(U=Jt);let Ee=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=Of(M,U,Q,Z,X);y.setMaterial(Z,Ee);let Re=Q.index,Ne=1;if(Z.wireframe===!0){if(Re=te.getWireframeAttribute(Q),Re===void 0)return;Ne=2}let Xe=Q.drawRange,Ke=Q.attributes.position,Ie=Xe.start*Ne,rt=(Xe.start+Xe.count)*Ne;Se!==null&&(Ie=Math.max(Ie,Se.start*Ne),rt=Math.min(rt,(Se.start+Se.count)*Ne)),Re!==null?(Ie=Math.max(Ie,0),rt=Math.min(rt,Re.count)):Ke!=null&&(Ie=Math.max(Ie,0),rt=Math.min(rt,Ke.count));let Lt=rt-Ie;if(Lt<0||Lt===1/0)return;ve.setup(X,Z,be,Q,Re);let yt,ut=ge;if(Re!==null&&(yt=oe.get(Re),ut=J,ut.setIndex(yt)),X.isMesh)Z.wireframe===!0?(y.setLineWidth(Z.wireframeLinewidth*Mt()),ut.setMode(k.LINES)):ut.setMode(k.TRIANGLES);else if(X.isLine){let Kt=Z.linewidth;Kt===void 0&&(Kt=1),y.setLineWidth(Kt*Mt()),X.isLineSegments?ut.setMode(k.LINES):X.isLineLoop?ut.setMode(k.LINE_LOOP):ut.setMode(k.LINE_STRIP)}else X.isPoints?ut.setMode(k.POINTS):X.isSprite&&ut.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(it.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Kt=X._multiDrawStarts,Ae=X._multiDrawCounts,cn=X._multiDrawCount,nt=Re?oe.get(Re).bytesPerElement:1,In=B.get(Z).currentProgram.getUniforms();for(let Kn=0;Kn<cn;Kn++)In.setValue(k,"_gl_DrawID",Kn),ut.render(Kt[Kn]/nt,Ae[Kn])}else if(X.isInstancedMesh)ut.renderInstances(Ie,Lt,X.count);else if(Q.isInstancedBufferGeometry){let Kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ae=Math.min(Q.instanceCount,Kt);ut.renderInstances(Ie,Lt,Ae)}else ut.render(Ie,Lt)};function hh(M,U,Q,Z){P!==null&&M.isNodeMaterial&&P.setObject(Z,M),et===!0&&Ce.setState(M,Q,!1),M.transparent===!0&&M.side===Mn&&M.forceSinglePass===!1?(M.side=$t,M.needsUpdate=!0,Wr(M,U,Z),M.side=Ws,M.needsUpdate=!0,Wr(M,U,Z),M.side=Mn):Wr(M,U,Z)}this.compile=function(M,U,Q=null){Q===null&&(Q=M),P!==null&&P.renderStart(M,U,Q),S=fe.get(Q),S.init(U),g.push(S),Q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==Q&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ot=this.localClippingEnabled,et=Ce.init(this.clippingPlanes,ot),et===!0&&Ce.setGlobalState(this.clippingPlanes,U),P!==null&&De.render(S.state.shadowsArray,Q,U);let Z=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let Ee=0;Ee<Se.length;Ee++){let be=Se[Ee];hh(be,Q,U,X),Z.add(be)}else hh(Se,Q,U,X),Z.add(Se)}),S=g.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(M,U,Q=null){let Z=this.compile(M,U,Q);return new Promise(X=>{function Se(){if(Z.forEach(function(Ee){let Re=B.get(Ee).currentProgram;(Re===void 0||Re.isReady())&&Z.delete(Ee)}),Z.size===0){X(M);return}setTimeout(Se,10)}it.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let hc=null;function kf(M){hc&&hc(M)}function dh(){oi.stop()}function ph(){oi.start()}let oi=new Kd;oi.setAnimationLoop(kf),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(M){hc=M,Le.setAnimationLoop(M),M===null?oi.stop():oi.start()},Le.addEventListener("sessionstart",dh),Le.addEventListener("sessionend",ph),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(M,U);let Q=Le.enabled===!0&&Le.isPresenting===!0,Z=A!==null&&(N===null||Q)&&A.begin(I,N);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(U),U=Le.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,U,N),S=fe.get(M,g.length),S.init(U),S.state.textureUnits=W.getTextureUnits(),g.push(S),he.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ge.setFromProjectionMatrix(he,Gn,U.reversedDepth),ot=this.localClippingEnabled,et=Ce.init(this.clippingPlanes,ot),b=de.get(M,w.length),b.init(),w.push(b),Le.enabled===!0&&Le.isPresenting===!0){let Ee=I.xr.getDepthSensingMesh();Ee!==null&&dc(Ee,U,-1/0,I.sortObjects)}dc(M,U,0,I.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),I.sortObjects===!0&&b.sort(Me,ze),ct=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,ct&&We.addToRenderList(b,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),et===!0&&Ce.beginShadows();let X=S.state.shadowsArray;if(De.render(X,M,U),et===!0&&Ce.endShadows(),(Z&&A.hasRenderPass())===!1){let Ee=b.opaque,be=b.transmissive;if(S.setupLights(),U.isArrayCamera){let Re=U.cameras;if(be.length>0)for(let Ne=0,Xe=Re.length;Ne<Xe;Ne++){let Ke=Re[Ne];mh(Ee,be,M,Ke)}ct&&We.render(M);for(let Ne=0,Xe=Re.length;Ne<Xe;Ne++){let Ke=Re[Ne];fh(b,M,Ke,Ke.viewport)}}else be.length>0&&mh(Ee,be,M,U),ct&&We.render(M),fh(b,M,U)}N!==null&&K===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),Z&&A.end(I),M.isScene===!0&&M.onAfterRender(I,M,U),ve.resetDefaultState(),F=-1,q=null,g.pop(),g.length>0?(S=g[g.length-1],W.setTextureUnits(S.state.textureUnits),et===!0&&Ce.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?b=w[w.length-1]:b=null,P!==null&&P.renderEnd()};function dc(M,U,Q,Z){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLightProbeGrid)S.pushLightProbeGrid(M);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(Ge)){Z&&Et.setFromMatrixPosition(M.matrixWorld).applyMatrix4(he);let Ee=ee.update(M),be=M.material;be.visible&&b.push(M,Ee,be,Q,Et.z,null,U)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(Ge))){let Ee=ee.update(M),be=M.material;if(Z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Et.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Et.copy(Ee.boundingSphere.center)),Et.applyMatrix4(M.matrixWorld).applyMatrix4(he)),Array.isArray(be)){let Re=Ee.groups;for(let Ne=0,Xe=Re.length;Ne<Xe;Ne++){let Ke=Re[Ne],Ie=be[Ke.materialIndex];Ie&&Ie.visible&&b.push(M,Ee,Ie,Q,Et.z,Ke,U)}}else be.visible&&b.push(M,Ee,be,Q,Et.z,null,U)}}let Se=M.children;for(let Ee=0,be=Se.length;Ee<be;Ee++)dc(Se[Ee],U,Q,Z)}function fh(M,U,Q,Z){let{opaque:X,transmissive:Se,transparent:Ee}=M;S.setupLightsView(Q),et===!0&&Ce.setGlobalState(I.clippingPlanes,Q),Z&&y.viewport($.copy(Z)),X.length>0&&Gr(X,U,Q),Se.length>0&&Gr(Se,U,Q),Ee.length>0&&Gr(Ee,U,Q),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function mh(M,U,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ie=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Tt(1,1,{generateMipmaps:!0,type:Ie?kt:wn,minFilter:qs,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let Se=S.state.transmissionRenderTarget[Z.id],Ee=Z.viewport||$;Se.setSize(Ee.z*I.transmissionResolutionScale,Ee.w*I.transmissionResolutionScale);let be=I.getRenderTarget(),Re=I.getActiveCubeFace(),Ne=I.getActiveMipmapLevel();I.setRenderTarget(Se),I.getClearColor(xe),we=I.getClearAlpha(),we<1&&I.setClearColor(16777215,.5),I.clear(),ct&&We.render(Q);let Xe=I.toneMapping;I.toneMapping=$n;let Ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),et===!0&&Ce.setGlobalState(I.clippingPlanes,Z),Gr(M,Q,Z),W.updateMultisampleRenderTarget(Se),W.updateRenderTargetMipmap(Se),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let rt=0,Lt=U.length;rt<Lt;rt++){let yt=U[rt],{object:ut,geometry:Kt,material:Ae,group:cn}=yt;if(Ae.side===Mn&&ut.layers.test(Z.layers)){let nt=Ae.side;Ae.side=$t,Ae.needsUpdate=!0,gh(ut,Q,Z,Kt,Ae,cn),Ae.side=nt,Ae.needsUpdate=!0,Ie=!0}}Ie===!0&&(W.updateMultisampleRenderTarget(Se),W.updateRenderTargetMipmap(Se))}I.setRenderTarget(be,Re,Ne),I.setClearColor(xe,we),Ke!==void 0&&(Z.viewport=Ke),I.toneMapping=Xe}function Gr(M,U,Q){let Z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Se=M.length;X<Se;X++){let Ee=M[X],{object:be,geometry:Re,group:Ne}=Ee,Xe=Ee.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),be.layers.test(Q.layers)&&gh(be,U,Q,Re,Xe,Ne)}}function gh(M,U,Q,Z,X,Se){P!==null&&X.isNodeMaterial&&P.setObject(M,X),M.onBeforeRender(I,U,Q,Z,X,Se),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(I,U,Q,Z,M,Se),X.transparent===!0&&X.side===Mn&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,I.renderBufferDirect(Q,U,Z,X,M,Se),X.side=Ws,X.needsUpdate=!0,I.renderBufferDirect(Q,U,Z,X,M,Se),X.side=Mn):I.renderBufferDirect(Q,U,Z,X,M,Se),M.onAfterRender(I,U,Q,Z,X,Se)}function Wr(M,U,Q){U.isScene!==!0&&(U=Jt);let Z=B.get(M),X=S.state.lights,Se=S.state.shadowsArray,Ee=X.state.version,be=ue.getParameters(M,X.state,Se,U,Q,S.state.lightProbeGridArray),Re=ue.getProgramCacheKey(be),Ne=Z.programs;Z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,Z.fog=U.fog;let Xe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Z.envMap=ae.get(M.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",Jn),Ne=new Map,Z.programs=Ne);let Ke=Ne.get(Re);if(Ke!==void 0){if(Z.currentProgram===Ke&&Z.lightsStateVersion===Ee)return yh(M,be),Ke}else be.uniforms=ue.getUniforms(M),P!==null&&M.isNodeMaterial&&P.build(M,Q,be),M.onBeforeCompile(be,I),Ke=ue.acquireProgram(be,Re),Ne.set(Re,Ke),Z.uniforms=be.uniforms;let Ie=Z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=Ce.uniform),yh(M,be),Z.needsLights=zf(M),Z.lightsStateVersion=Ee,Z.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.lightProbe.value=X.state.probe,Ie.sunLights.value=X.state.sun,Ie.sunLightShadows.value=X.state.sunShadow,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.sunShadowMatrix.value=X.state.sunShadowMatrix,Ie.sunShadowCascade.value=X.state.sunShadowCascade,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.lightProbeGrid=S.state.lightProbeGridArray.length>0,Z.currentProgram=Ke,Z.uniformsList=null,Ke}function vh(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=oa.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function yh(M,U){let Q=B.get(M);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Ff(M,U){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;x.setFromMatrixPosition(U.matrixWorld);for(let Q=0,Z=M.length;Q<Z;Q++){let X=M[Q];if(X.texture!==null&&X.boundingBox.containsPoint(x))return X}return null}function Of(M,U,Q,Z,X){U.isScene!==!0&&(U=Jt),W.resetTextureUnits();let Se=U.fog,Ee=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?U.environment:null,be=N===null?I.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Je.workingColorSpace,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ne=ae.get(Z.envMap||Ee,Re),Xe=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ie=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,Lt=!!Q.morphAttributes.color,yt=$n;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(yt=I.toneMapping);let ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Kt=ut!==void 0?ut.length:0,Ae=B.get(Z),cn=S.state.lights;if(et===!0&&(ot===!0||M!==q)){let ft=M===q&&Z.id===F;Ce.setState(Z,M,ft)}let nt=!1;Z.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==cn.state.version||Ae.outputColorSpace!==be||X.isBatchedMesh&&Ae.batching===!1||!X.isBatchedMesh&&Ae.batching===!0||X.isBatchedMesh&&Ae.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ae.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ae.instancing===!1||!X.isInstancedMesh&&Ae.instancing===!0||X.isSkinnedMesh&&Ae.skinning===!1||!X.isSkinnedMesh&&Ae.skinning===!0||X.isInstancedMesh&&Ae.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ae.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ae.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ae.instancingMorph===!1&&X.morphTexture!==null||Ae.envMap!==Ne||Z.fog===!0&&Ae.fog!==Se||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Ce.numPlanes||Ae.numIntersection!==Ce.numIntersection)||Ae.vertexAlphas!==Xe||Ae.vertexTangents!==Ke||Ae.morphTargets!==Ie||Ae.morphNormals!==rt||Ae.morphColors!==Lt||Ae.toneMapping!==yt||Ae.morphTargetsCount!==Kt||!!Ae.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(nt=!0):(nt=!0,Ae.__version=Z.version);let In=Ae.currentProgram;nt===!0&&(In=Wr(Z,U,X),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,In,Ae));let Kn=!1,Cs=!1,Ci=!1,lt=In.getUniforms(),Ct=Ae.uniforms;if(y.useProgram(In.program)&&(Kn=!0,Cs=!0,Ci=!0),Z.id!==F&&(F=Z.id,Cs=!0),Ae.needsLights){let ft=Ff(S.state.lightProbeGridArray,X);Ae.lightProbeGrid!==ft&&(Ae.lightProbeGrid=ft,Cs=!0)}if(Kn||q!==M){y.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(k,"projectionMatrix",M.projectionMatrix),lt.setValue(k,"viewMatrix",M.matrixWorldInverse);let Is=lt.map.cameraPosition;Is!==void 0&&Is.setValue(k,je.setFromMatrixPosition(M.matrixWorld)),C.logarithmicDepthBuffer&&lt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&lt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),q!==M&&(q=M,Cs=!0,Ci=!0)}if(Ae.needsLights&&(cn.state.sunShadowMap.length>0&&lt.setValue(k,"sunShadowMap",cn.state.sunShadowMap,W),cn.state.directionalShadowMap.length>0&&lt.setValue(k,"directionalShadowMap",cn.state.directionalShadowMap,W),cn.state.spotShadowMap.length>0&&lt.setValue(k,"spotShadowMap",cn.state.spotShadowMap,W),cn.state.pointShadowMap.length>0&&lt.setValue(k,"pointShadowMap",cn.state.pointShadowMap,W)),X.isSkinnedMesh){lt.setOptional(k,X,"bindMatrix"),lt.setOptional(k,X,"bindMatrixInverse");let ft=X.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),lt.setValue(k,"boneTexture",ft.boneTexture,W))}X.isBatchedMesh&&(lt.setOptional(k,X,"batchingTexture"),lt.setValue(k,"batchingTexture",X._matricesTexture,W),lt.setOptional(k,X,"batchingIdTexture"),lt.setValue(k,"batchingIdTexture",X._indirectTexture,W),lt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(k,"batchingColorTexture",X._colorsTexture,W));let Rs=Q.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&D.update(X,Q,In),(Cs||Ae.receiveShadow!==X.receiveShadow)&&(Ae.receiveShadow=X.receiveShadow,lt.setValue(k,"receiveShadow",X.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&U.environment!==null&&(Ct.envMapIntensity.value=U.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=E_()),Cs){if(lt.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ae.needsLights&&Bf(Ct,Ci),Se&&Z.fog===!0&&Te.refreshFogUniforms(Ct,Se),Te.refreshMaterialUniforms(Ct,Z,ne,Y,S.state.transmissionRenderTarget[M.id]),Ae.needsLights&&Ae.lightProbeGrid){let ft=Ae.lightProbeGrid;Ct.probesSH.value=ft.texture,Ct.probesMin.value.copy(ft.boundingBox.min),Ct.probesMax.value.copy(ft.boundingBox.max),Ct.probesResolution.value.copy(ft.resolution)}oa.upload(k,vh(Ae),Ct,W)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(oa.upload(k,vh(Ae),Ct,W),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&lt.setValue(k,"center",X.center),lt.setValue(k,"modelViewMatrix",X.modelViewMatrix),lt.setValue(k,"normalMatrix",X.normalMatrix),lt.setValue(k,"modelMatrix",X.matrixWorld),Z.uniformsGroups!==void 0){let ft=Z.uniformsGroups;for(let Is=0,Ri=ft.length;Is<Ri;Is++){let xh=ft[Is];re.update(xh,In),re.bind(xh,In)}}return In}function Bf(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function zf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,U,Q){let Z=B.get(M);Z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),B.get(M.texture).__webglTexture=U,B.get(M.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let Q=B.get(M);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,Q=0){N=M,j=U,K=Q;let Z=null,X=!1,Se=!1;if(M){let be=B.get(M);if(be.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),$.copy(M.viewport),ie.copy(M.scissor),le=M.scissorTest,y.viewport($),y.scissor(ie),y.setScissorTest(le),F=-1;return}else if(be.__webglFramebuffer===void 0)W.setupRenderTarget(M);else if(be.__hasExternalTextures)W.rebindTextures(M,B.get(M.texture).__webglTexture,B.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xe=M.depthTexture;if(be.__boundDepthTexture!==Xe){if(Xe!==null&&B.has(Xe)&&(M.width!==Xe.image.width||M.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(M)}}let Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);let Ne=B.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?Z=Ne[U][Q]:Z=Ne[U],X=!0):M.samples>0&&W.useMultisampledRTT(M)===!1?Z=B.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?Z=Ne[Q]:Z=Ne,$.copy(M.viewport),ie.copy(M.scissor),le=M.scissorTest}else $.copy(pe).multiplyScalar(ne).floor(),ie.copy(Ze).multiplyScalar(ne).floor(),le=vt;if(Q!==0&&(Z=V),y.bindFramebuffer(k.FRAMEBUFFER,Z)&&y.drawBuffers(M,Z),y.viewport($),y.scissor(ie),y.setScissorTest(le),X){let be=B.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Q)}else if(Se){let be=U;for(let Re=0;Re<M.textures.length;Re++){let Ne=B.get(M.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Ne.__webglTexture,Q,be)}}else if(M!==null&&Q!==0){let be=B.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Q)}F=-1};function _h(M){let U=B.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=C.textureFormatReadable(M.format),U.__typeReadable=C.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,Q,Z,X,Se,Ee,be=0){if(!(M&&M.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=B.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){y.bindFramebuffer(k.FRAMEBUFFER,Re);try{let Ne=M.textures[be],Xe=Ne.format,Ke=Ne.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let Ie=_h(Ne);if(Ie.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-Z&&Q>=0&&Q<=M.height-X&&k.readPixels(U,Q,Z,X,ce.convert(Xe),ce.convert(Ke),Se)}finally{let Ne=N!==null?B.get(N).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(M,U,Q,Z,X,Se,Ee,be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=B.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re)if(U>=0&&U<=M.width-Z&&Q>=0&&Q<=M.height-X){y.bindFramebuffer(k.FRAMEBUFFER,Re);let Ne=M.textures[be],Xe=Ne.format,Ke=Ne.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let Ie=_h(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(U,Q,Z,X,ce.convert(Xe),ce.convert(Ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Lt=N!==null?B.get(N).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,Lt);let yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Td(k,yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(rt),k.deleteSync(yt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,Q=0){let Z=Math.pow(2,-Q),X=Math.floor(M.image.width*Z),Se=Math.floor(M.image.height*Z),Ee=U!==null?U.x:0,be=U!==null?U.y:0;W.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ee,be,X,Se),y.unbindTexture()},this.copyTextureToTexture=function(M,U,Q=null,Z=null,X=0,Se=0){let Ee,be,Re,Ne,Xe,Ke,Ie,rt,Lt,yt=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(Q!==null)Ee=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Re=Q.isBox3?Q.max.z-Q.min.z:1,Ne=Q.min.x,Xe=Q.min.y,Ke=Q.isBox3?Q.min.z:0;else{let Ct=Math.pow(2,-X);Ee=Math.floor(yt.width*Ct),be=Math.floor(yt.height*Ct),M.isDataArrayTexture?Re=yt.depth:M.isData3DTexture?Re=Math.floor(yt.depth*Ct):Re=1,Ne=0,Xe=0,Ke=0}Z!==null?(Ie=Z.x,rt=Z.y,Lt=Z.z):(Ie=0,rt=0,Lt=0);let ut=ce.convert(U.format),Kt=ce.convert(U.type),Ae;U.isData3DTexture?(W.setTexture3D(U,0),Ae=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(W.setTexture2DArray(U,0),Ae=k.TEXTURE_2D_ARRAY):(W.setTexture2D(U,0),Ae=k.TEXTURE_2D),y.activeTexture(k.TEXTURE0),y.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),y.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),y.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=y.getParameter(k.UNPACK_ROW_LENGTH),nt=y.getParameter(k.UNPACK_IMAGE_HEIGHT),In=y.getParameter(k.UNPACK_SKIP_PIXELS),Kn=y.getParameter(k.UNPACK_SKIP_ROWS),Cs=y.getParameter(k.UNPACK_SKIP_IMAGES);y.pixelStorei(k.UNPACK_ROW_LENGTH,yt.width),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt.height),y.pixelStorei(k.UNPACK_SKIP_PIXELS,Ne),y.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);let Ci=M.isDataArrayTexture||M.isData3DTexture,lt=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let Ct=B.get(M),Rs=B.get(U),ft=B.get(Ct.__renderTarget),Is=B.get(Rs.__renderTarget);y.bindFramebuffer(k.READ_FRAMEBUFFER,ft.__webglFramebuffer),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,Is.__webglFramebuffer);for(let Ri=0;Ri<Re;Ri++)Ci&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,B.get(M).__webglTexture,X,Ke+Ri),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,B.get(U).__webglTexture,Se,Lt+Ri)),k.blitFramebuffer(Ne,Xe,Ee,be,Ie,rt,Ee,be,k.DEPTH_BUFFER_BIT,k.NEAREST);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||B.has(M)){let Ct=B.get(M),Rs=B.get(U);y.bindFramebuffer(k.READ_FRAMEBUFFER,L),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let ft=0;ft<Re;ft++)Ci?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.__webglTexture,X,Ke+ft):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ct.__webglTexture,X),lt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rs.__webglTexture,Se,Lt+ft):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rs.__webglTexture,Se),X!==0?k.blitFramebuffer(Ne,Xe,Ee,be,Ie,rt,Ee,be,k.COLOR_BUFFER_BIT,k.NEAREST):lt?k.copyTexSubImage3D(Ae,Se,Ie,rt,Lt+ft,Ne,Xe,Ee,be):k.copyTexSubImage2D(Ae,Se,Ie,rt,Ne,Xe,Ee,be);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else lt?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Ae,Se,Ie,rt,Lt,Ee,be,Re,ut,Kt,yt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ae,Se,Ie,rt,Lt,Ee,be,Re,ut,yt.data):k.texSubImage3D(Ae,Se,Ie,rt,Lt,Ee,be,Re,ut,Kt,yt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Ie,rt,Ee,be,ut,Kt,yt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Ie,rt,yt.width,yt.height,ut,yt.data):k.texSubImage2D(k.TEXTURE_2D,Se,Ie,rt,Ee,be,ut,Kt,yt);y.pixelStorei(k.UNPACK_ROW_LENGTH,cn),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,nt),y.pixelStorei(k.UNPACK_SKIP_PIXELS,In),y.pixelStorei(k.UNPACK_SKIP_ROWS,Kn),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Cs),Se===0&&U.generateMipmaps&&k.generateMipmap(Ae),y.unbindTexture()},this.initRenderTarget=function(M){B.get(M).__webglFramebuffer===void 0&&W.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?W.setTextureCube(M,0):M.isData3DTexture?W.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?W.setTexture2DArray(M,0):W.setTexture2D(M,0),y.unbindTexture()},this.resetState=function(){j=0,K=0,N=null,y.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var nn={high:{label:"High",scale:1,minScale:.75,maxDpr:2,surface:5,spots:!0,particles:9e3,glow:2,rays:!0,lens:{res:1,taps:4},stars:7e3,bloom:{strength:.42,radius:.32,threshold:.9,res:1},cells:!0},medium:{label:"Medium",scale:.85,minScale:.7,maxDpr:1.5,surface:3,spots:!0,particles:4e3,glow:1,rays:!1,lens:{res:.75,taps:1},stars:4e3,bloom:{strength:.35,radius:.3,threshold:.92,res:.5},cells:!1},low:{label:"Low",scale:.65,minScale:.5,maxDpr:1,surface:1,spots:!1,particles:1500,glow:1,rays:!1,lens:{res:.5,taps:1},stars:1600,bloom:null,cells:!1}},zl=["low","medium","high"],Ys={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3},gr={fps:30,seconds:4,step:.1};function ip(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function ap(n){let e=new Fl({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return e.toneMapping=mi,e.toneMappingExposure=1,e.outputColorSpace=hn,e.setClearColor(66055,1),e}var ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},C_=new _s(-1,1,1,-1,0,1),Ru=class extends Ut{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},R_=new Ru,Js=class{constructor(e){this._mesh=new ht(R_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ua=class extends Tn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bs.clone(e.uniforms),this.material=new tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Js(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vr=class extends Tn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},Vl=class extends Tn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Hl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new Oe);this._width=s.width,this._height=s.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ua(ca),this.copyPass.material.blending=Ln,this.timer=new Ka}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let i=0,a=this.passes.length;i<a;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}vr!==void 0&&(r instanceof vr?s=!0:r instanceof Vl&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gl=class extends Tn{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,s){let i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var rp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ha=class n extends Tn{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(a,r,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Tt(a,r,{type:kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Tt(a,r,{type:kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}let o=rp;this.highPassUniforms=bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Oe(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bs.clone(ca.uniforms),this.blendMaterial=new tt({uniforms:this.copyUniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,premultipliedAlpha:!0,blending:Wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new vs,this._fsQuad=new Js(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Oe(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(s*s))/s);let i=[],a=[];for(let r=1;r<e;r+=2){let o=t[r],l=r+1<e?t[r+1]:0,c=o+l;i.push((r*o+(r+1)*l)/c),a.push(c)}return new tt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ha.BlurDirectionX=new Oe(1,0);ha.BlurDirectionY=new Oe(0,1);var yr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Wl=class extends Tn{constructor(){super(),this.isOutputPass=!0,this.uniforms=bs.clone(yr.uniforms),this.material=new Qi({name:yr.name,uniforms:this.uniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader}),this._fsQuad=new Js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===er?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _r=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;function I_(n){let e=new Float32Array(n*3),t=new Float32Array(n),s=new Float32Array(n*3),i=12345,a=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let c=0;c<n;c++){let h=a()*2-1,d=a()*Math.PI*2,u=Math.sqrt(1-h*h);e[c*3]=u*Math.cos(d)*9e3,e[c*3+1]=h*9e3,e[c*3+2]=u*Math.sin(d)*9e3;let p=a();t[c]=.9+2.6*p*p*p+(a()<.006?2.2:0);let v=a(),_=v<.12?[.7,.8,1]:v<.3?[1,.78,.55]:v<.55?[1,.93,.82]:[.93,.95,1],f=.85+.15*a();s[c*3]=_[0]*f,s[c*3+1]=_[1]*f,s[c*3+2]=_[2]*f}let r=new Ut;r.setAttribute("position",new Rt(e,3)),r.setAttribute("aSize",new Rt(t,1)),r.setAttribute("aTint",new Rt(s,3));let o=new tt({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,blending:Wn,depthWrite:!1,transparent:!0}),l=new Ki(r,o);return l.frustumCulled=!1,l.renderOrder=-3,l}var P_=`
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
  }`,op=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,L_=`
  float worley(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z));
      vec3 o = vec3(hash3(i + g), hash3(i + g + 17.13), hash3(i + g + 31.71));
      vec3 r = g + o - f; d = min(d, dot(r, r));
    }
    return sqrt(d); }
`,lp=`
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots; uniform float uCells; uniform float uConv;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${_r}
  #ifdef CELLS
  ${L_}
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
  }`,Ss=8,N_=`
  uniform float uOuter[${Ss}]; uniform vec3 uCol[${Ss}]; uniform float uBurn[${Ss}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${_r}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${Ss}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${Ss}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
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
  }`,cp="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",up=`
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`,D_=`
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`,U_=`
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;function hp(n,e){let t=e==="nebula"?777:4242,s=()=>(t=t*16807%2147483647)/2147483647,i=new Float32Array(n*3),a=new Float32Array(n),r=new Float32Array(n*3),o=new Float32Array(n),l=new H;for(let u=0;u<n;u++){let p=s()*2-1,v=s()*Math.PI*2,_=Math.sqrt(1-p*p);l.set(_*Math.cos(v),p,_*Math.sin(v));let f;if(e==="nebula"){f=(.75+.55*l.y*l.y)*(.92+.16*s()),s()<.35&&(f*=.55+.35*s());let T=Math.min(1,Math.max(0,(f-.4)/.9));r[u*3]=.35+.65*T,r[u*3+1]=.85-.55*T,r[u*3+2]=.8-.45*T,o[u]=.05+.08*s()}else{f=(.9+.12*(Math.sin(l.x*9+1.3)*Math.sin(l.y*7+.4)*Math.sin(l.z*8+2.1)))*(.94+.12*s());let T=s();r[u*3]=1,r[u*3+1]=.55+.4*T,r[u*3+2]=.3+.5*T*T,o[u]=.05+.1*s()}i[u*3]=l.x,i[u*3+1]=l.y,i[u*3+2]=l.z,a[u]=f}let c=new Ut;c.setAttribute("position",new Rt(new Float32Array(n*3),3)),c.setAttribute("aDir",new Rt(i,3)),c.setAttribute("aR",new Rt(a,1)),c.setAttribute("aCol",new Rt(r,3)),c.setAttribute("aSize",new Rt(o,1));let h=new tt({uniforms:{uRadius:{value:1},uAlpha:{value:0},uPx:{value:400}},vertexShader:D_,fragmentShader:U_,blending:Wn,depthWrite:!1,transparent:!0}),d=new Ki(c,h);return d.frustumCulled=!1,d.visible=!1,d}var k_=`
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`,F_=`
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
  }`,O_=`
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${_r}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,B_=`
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`,dp="varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",z_=`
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
  }`,V_={uniforms:{tDiffuse:{value:null},uRes:{value:new Oe(1,1)},uCenter:{value:new Oe},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function pp(n){let e=new Ji,t=new en(40,16/10,.01,4e4),s=null,i=null,a=new H(-Math.SQRT1_2,-.3,-Math.SQRT1_2).normalize(),r=new H().crossVectors(a,new H(.25,1,0)).normalize(),o=new tt({uniforms:{uBand:{value:r},uGain:{value:1}},defines:{OCTAVES:3},side:$t,depthWrite:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:P_}),l=new ht(new is(12e3,48,24),o);l.renderOrder=-4,l.frustumCulled=!1,e.add(l);let c=new es;e.add(c);let h={uColor:{value:new ke(1,1,1)},uTime:{value:0},uCut:{value:0},uBright:{value:1.15},uSpots:{value:1},uCells:{value:12},uConv:{value:1}},d=new tt({uniforms:h,vertexShader:op,fragmentShader:lp,defines:{OCTAVES:3}}),u=new ht(new is(1,96,64),d);c.add(u);let p={uOuter:{value:new Array(Ss).fill(0)},uCol:{value:Array.from({length:Ss},()=>new ke)},uBurn:{value:new Array(Ss).fill(0)},uN:{value:0},uTime:{value:0},uBright:{value:1}},v=new tt({uniforms:p,side:Mn,defines:{OCTAVES:2},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:N_}),_=new Za(1,96,-Math.PI/2,Math.PI),f=new ht(_,v);f.rotation.y=-Math.PI/2;let m=new ht(_,v),T=new es;T.add(f,m),T.visible=!1,c.add(T);let E=B=>{let W=new tt({uniforms:{uColor:{value:new ke},uStrength:{value:0},uFall:{value:B},uTime:{value:0},uRays:{value:0}},vertexShader:cp,fragmentShader:up,blending:Wn,transparent:!0,depthWrite:!1}),ae=new ht(new ys(1,1),W);return ae.renderOrder=2,ae.visible=!1,e.add(ae),ae},x=[E(5.5),E(2.2)],b={uColor:{value:new ke(1,1,1)},uTime:h.uTime,uCut:{value:0},uBright:{value:1.1},uSpots:{value:.5},uCells:{value:12},uConv:{value:1}},S=new tt({uniforms:b,vertexShader:op,fragmentShader:lp,defines:{OCTAVES:2}}),w=new ht(new is(1,32,20),S);w.visible=!1,e.add(w);let g=E(5.5),A=new H,I=new H,R=null;function P(B,W,ae,oe){I.copy(W).sub(t.position);let te=I.length(),ee=Math.min(ae,te*.5);I.normalize().multiplyScalar(ee).add(W),ct(B,ae*oe*((te+ee)/te),I)}let V=null,L=null,O=(B,W,ae,oe,te)=>{let ee=new tt({uniforms:{uIn:{value:new ke(...B)},uOut:{value:new ke(...W)},uAlpha:{value:0},uTime:{value:0},uSeed:{value:oe},uStretch:{value:ae},uRing:{value:te}},vertexShader:k_,fragmentShader:F_,defines:{OCTAVES:3},blending:Wn,transparent:!0,depthWrite:!1,side:Mn}),ue=new ht(new is(1,64,48),ee);return ue.visible=!1,ue.renderOrder=3,e.add(ue),ue},j=O([.2,.75,.7],[.95,.25,.3],1.3,3,1),K=O([1,.85,.55],[1,.35,.12],1,11,0),N=[new ke(.85,.92,1),new ke(1,.75,.45)],F=[new ke(1,.55,.25),new ke(.85,.18,.1)],q={uColor:{value:new ke(.85,.9,1)},uBright:{value:2.2},uTime:{value:0}},$=new tt({uniforms:q,vertexShader:dp,fragmentShader:O_,defines:{OCTAVES:2}}),ie=new ht(new is(1,48,32),$);ie.visible=!1,e.add(ie);let le=new ht(new ys(1,1),new tt({uniforms:{uColor:{value:new ke(.7,.8,1)},uStrength:{value:.8},uFall:{value:4.5},uTime:{value:0},uRays:{value:0}},vertexShader:cp,fragmentShader:up,blending:Wn,transparent:!0,depthWrite:!1}));le.visible=!1,le.renderOrder=2,e.add(le);let xe=new ht(new is(1,48,32),new tt({vertexShader:dp,fragmentShader:B_}));xe.visible=!1,e.add(xe);let we=new ht(new Xa(1,1.03,96),new vs({color:9416920,transparent:!0,depthWrite:!1,toneMapped:!1}));we.visible=!1,e.add(we);let Be=null,Y=new tt({uniforms:{tScene:{value:null},uRes:{value:new Oe(1,1)},uCenter:{value:new Oe},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:z_,depthTest:!1,depthWrite:!1}),ne=new Ji,Me=new ht(new ys(2,2),Y);Me.frustumCulled=!1,ne.add(Me);let ze=new _s(-1,1,1,-1,0,1),pe=null,Ze=null,vt=null,Ge={w:1,h:1,pr:1};function et(){pe&&(pe.dispose(),pe=null),s.bloom&&(pe=new Hl(n),pe.addPass(new Gl(e,t)),vt=new ua(V_),vt.enabled=!1,pe.addPass(vt),Ze=new ha(new Oe(Ge.w*s.bloom.res,Ge.h*s.bloom.res),s.bloom.strength,s.bloom.radius,s.bloom.threshold),pe.addPass(Ze),pe.addPass(new Wl),ot(Ge.w,Ge.h,Ge.pr))}function ot(B,W,ae){Ge={w:B,h:W,pr:ae},pe&&(pe.setPixelRatio(ae),pe.setSize(B,W),Ze.resolution.set(B*ae*s.bloom.res,W*ae*s.bloom.res))}let he={kmPerUnit:1,starRadius:1,starVisible:!0,cut:0,layers:[],temp:5772,bright:1,glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0},je=new H,Et=new H;function Jt(B){s=B,i&&(e.remove(i),i.geometry.dispose(),i.material.dispose()),i=I_(s.stars),e.add(i),o.defines={OCTAVES:Math.min(4,s.surface)},s.surface<=1&&(o.defines.SKY_PLAIN=1),o.needsUpdate=!0,v.defines={OCTAVES:s.surface<=1?1:2},v.needsUpdate=!0,d.defines={OCTAVES:s.surface},s.spots&&(d.defines.SPOTS=1),s.cells&&(d.defines.CELLS=1),d.needsUpdate=!0,S.defines={OCTAVES:Math.min(2,s.surface)},s.spots&&(S.defines.SPOTS=1),S.needsUpdate=!0;for(let W of[V,L])W&&(e.remove(W),W.geometry.dispose(),W.material.dispose());V=hp(s.particles,"nebula"),e.add(V);for(let W of[j,K,ie])W.material.defines={OCTAVES:Math.max(2,Math.min(4,s.surface-1))},s.surface<=1&&(W.material.defines.NO_RIDGE=1),W.material.needsUpdate=!0;L=hp(s.particles,"sn"),e.add(L),Be&&(Be.dispose(),Be=null),et()}function ct(B,W,ae){ae?B.position.copy(ae):B.position.set(0,0,0),B.quaternion.copy(t.quaternion),B.scale.set(W,W,W)}function Mt(B,W,ae){Object.assign(he,ae);let oe=he.kmPerUnit,te=he.starRadius/oe,ee=ae.layout||null;R=ee,A.set(1,0,0).applyQuaternion(t.quaternion),c.position.copy(A).multiplyScalar(ee?ee.main:0),c.visible=he.starVisible&&te>1e-4,c.scale.setScalar(Math.max(te,1e-4)),h.uTime.value=W,h.uCut.value=he.cut>.5?1:0,h.uBright.value=(s.bloom?1:1.12)*he.bright,h.uSpots.value=Math.max(0,Math.min(1,(6500-(he.temp||6e3))/1500)),h.uConv.value=Math.max(.15,Math.min(1,(12e3-(he.temp||6e3))/6e3)),h.uCells.value=he.cellScale||12,T.visible=he.cut>.5&&c.visible,p.uTime.value=W,p.uBright.value=Math.max(.4,he.bright);let ue=he.layers.slice(0,Ss);p.uN.value=ue.length,ue.forEach((J,ce)=>{p.uOuter.value[ce]=J.outer,p.uCol.value[ce].setRGB(J.color[0],J.color[1],J.color[2]),p.uBurn.value[ce]=J.role==="core"||J.role==="shell"?1:0});let Te=he.rgb||[1,1,1];h.uColor.value.setRGB(Te[0],Te[1],Te[2]);let de=he.glow*(c.visible?1:0);x.forEach((J,ce)=>{let ve=de>.01&&ce<s.glow;if(J.visible=ve,!ve)return;P(J,c.position,te,ce?5.2:2.7);let re=J.material.uniforms;re.uColor.value.setRGB(Te[0],Te[1],Te[2]),re.uStrength.value=de*(s.bloom?ce?.07:.45:ce?.3:.8)*he.bright,re.uTime.value=W,re.uRays.value=s.rays?.55:0});let fe=ee&&ee.sun!==null?ee.sunR:0;if(w.visible=!!(ee&&ee.sun!==null&&ee.sunDraw)&&c.visible,g.visible=w.visible&&s.glow>1,w.visible){w.position.copy(A).multiplyScalar(ee.sun),w.scale.setScalar(Math.max(fe,1e-5)),b.uColor.value.setRGB(ee.sunRgb[0],ee.sunRgb[1],ee.sunRgb[2]),b.uBright.value=s.bloom?1:1.12,P(g,w.position,fe,2.7);let J=g.material.uniforms;J.uColor.value.setRGB(ee.sunRgb[0],ee.sunRgb[1],ee.sunRgb[2]),J.uStrength.value=s.bloom?.45:.8,J.uTime.value=W,J.uRays.value=0}let Ce=n.domElement.height/(2*Math.tan(Xn.degToRad(t.fov/2))),De=Math.max(0,Math.min(1,he.snHeat===void 0?.5:he.snHeat));K.material.uniforms.uIn.value.copy(F[0]).lerp(N[0],De),K.material.uniforms.uOut.value.copy(F[1]).lerp(N[1],De);for(let[J,ce,ve]of[[j,he.nebula,he.nebulaAlpha],[K,he.sn,he.snAlpha]])J.visible=ve>.005,J.scale.setScalar(Math.max(ce,1e-4)*.97),J.material.uniforms.uAlpha.value=ve*(J===j?s.bloom?.42:.75:s.bloom?.55:.7),J.material.uniforms.uTime.value=W;for(let[J,ce,ve]of[[V,he.nebula,he.nebulaAlpha],[L,he.sn,he.snAlpha]])J.visible=ve>.005,J.material.uniforms.uRadius.value=ce,J.material.uniforms.uAlpha.value=ve*(J===V?.45:.8),J.material.uniforms.uPx.value=Ce;let We=he.remnantRadius/oe;ie.visible=!!he.remnant&&he.remnantAlpha>.01,ie.scale.setScalar(Math.max(We,1e-5)),q.uBright.value=(he.remnant==="ns"?1.5:1.35)*he.remnantAlpha,he.remnant==="ns"?q.uColor.value.setRGB(.5,.66,1):q.uColor.value.setRGB(.88,.93,1),q.uTime.value=W;let D=7/(n.domElement.height/(2*Math.tan(Xn.degToRad(t.fov/2))*t.position.length())),ge=!!he.remnant&&he.remnantPoint;if(le.visible=ie.visible||ge,le.visible&&(ct(le,Math.max(We*4,D*n.getPixelRatio()*6)),le.material.uniforms.uStrength.value=.8*Math.max(he.remnantAlpha,ge?1:0)),xe.visible=he.earth,we.visible=he.earth,he.earth){let J=he.earthRadius/oe,ce=he.earthOffset/oe;xe.scale.setScalar(J),xe.position.set(0,0,0),Et.set(1,0,0).applyQuaternion(t.quaternion),xe.position.copy(Et).multiplyScalar(ce),ct(we,J*1.04,xe.position)}i&&(i.material.uniforms.uScale.value=n.getPixelRatio()),o.uniforms.uGain.value+=((he.bh?4:1)-o.uniforms.uGain.value)*Math.min(1,B*2)}function k(B){let W=t.position.length();return B/2/(Math.tan(Xn.degToRad(t.fov/2))*W)}function zt(B,W,ae){return je.copy(B).project(t),je.z>-1&&je.z<1?{x:(je.x*.5+.5)*W,y:(-je.y*.5+.5)*ae}:null}function it(B,W,ae,oe=new H){let te=he.starRadius/he.kmPerUnit,ee=(W+ae)/2*te,ue=Xn.degToRad(62-B*19);return oe.set(ee*Math.cos(ue),ee*Math.sin(ue),0).add(c.position)}let C=(B=new H)=>B.copy(c.position),y=(B=new H)=>B.copy(A).multiplyScalar(R&&R.sun!==null?R.sun:0);function G(){if(pe){if(vt.enabled=!!he.bh,he.bh){let fe=Ge.w*Ge.pr,Ce=Ge.h*Ge.pr;je.set(0,0,0).project(t);let De=Ce/2/(Math.tan(Xn.degToRad(t.fov/2))*t.position.length()),We=he.bhRadius/he.kmPerUnit*De,D=vt.uniforms;D.uRes.value.set(fe,Ce),D.uCenter.value.set((je.x*.5+.5)*fe,(je.y*.5+.5)*Ce),D.uDisc.value=We,D.uThetaE.value=We*1.7,D.uTaps.value=s.lens.taps}pe.render();return}if(!he.bh){n.setRenderTarget(null),n.render(e,t);return}let B=n.getDrawingBufferSize(new Oe),W=s.lens.res,ae=Math.max(2,Math.round(B.x*W)),oe=Math.max(2,Math.round(B.y*W));(!Be||Be.width!==ae||Be.height!==oe)&&(Be&&Be.dispose(),Be=new Tt(ae,oe,{type:kt,depthBuffer:!0})),n.setRenderTarget(Be),n.render(e,t),n.setRenderTarget(null),je.set(0,0,0).project(t);let te=(je.x*.5+.5)*ae,ee=(je.y*.5+.5)*oe,ue=oe/2/(Math.tan(Xn.degToRad(t.fov/2))*t.position.length()),Te=he.bhRadius/he.kmPerUnit*ue,de=Y.uniforms;de.tScene.value=Be.texture,de.uRes.value.set(ae,oe),de.uCenter.value.set(te,ee),de.uDisc.value=Te,de.uThetaE.value=Te*1.7,de.uTaps.value=s.lens.taps,n.render(ne,ze)}return{scene:e,camera:t,setTier:Jt,update:Mt,render:G,resize:ot,pixelsPerUnit:k,project:zt,layerAnchor:it,starCenter:C,sunCenter:y,get tier(){return s}}}var fp={_about:{what:"The stars of the tool. Every duration and temperature carries its own source and status. The first build had three stars (1, 15 and 25 solar masses); the 5 solar mass star was added later, and on 30 November 2026 a 60 solar mass star took over the black-hole ending, so the 25 solar mass star now ends as a neutron star, as OpenStax Astronomy 2e gives for 10 to 40 solar masses. The 5 and 25 solar mass stars are optional: the completion code needs the 1, 15 and 60 solar mass stars.",added:"radius and surface_temperature of each stage were added during the first build (status to-verify); see REVIEW.md.",optional:'A star with "optional": true can be run like any other but is not needed for the completion code. Remove the flag to make it required.',checked:"Source check of 2026-11-30: a value marked sourced or calculated was checked against the source named in its own source field; a value still marked to-verify carries a note where a search found something but not enough. REVIEW.md, section 1, lists them."},stars:[{id:"m1",label:"1 solar mass",mass_solar:1,like:"a star like the Sun",origin_category:"lowmass",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["pp1","pp2","pp3","ppnet"],core_temperature:{value:15e6,unit:"K",source:"NASA, Sun facts (science.nasa.gov/sun/facts): the core is about 15 million degrees Celsius; OpenStax Astronomy 2e, Table 22.2: core temperature 15,000,000 K; checked 2026-11-30",status:"sourced"},duration:{value:1e10,unit:"years",source:"OpenStax Astronomy 2e, section 22.1: a star of 1 solar mass remains on the main sequence for roughly 10 billion years; NASA, Sun facts: formed 4.6 billion years ago, a little less than halfway through its life; checked 2026-11-30",status:"sourced"},radius:{value:1,unit:"solar radii",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"},surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:1e8,unit:"K",source:"OpenStax Astronomy 2e, section 22.4: helium fusion begins once the core reaches a temperature of 100 million K; checked 2026-11-30",status:"sourced"},duration:{value:1e8,unit:"years",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},note:"The star never gets hot enough to burn carbon.",radius:{value:10,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},surface_temperature:{value:4800,unit:"K",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30. The earlier figure was 4700 K.",status:"sourced"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.57,unit:"solar masses",source:"calculated from Cummings et al. 2018, The White Dwarf Initial-Final Mass Relation for Progenitor Stars From 0.85 to 7.5 solar masses (arXiv:1809.01673), equations 1 and 4: for a star of 1 solar mass, 0.56 solar masses (PARSEC-based fit) and 0.57 (MIST-based fit), with a scatter of 0.06 solar masses; checked 2026-11-30",status:"calculated",note:"Second source check, 30 November 2026. The earlier figure was 0.6 solar masses, the typical textbook value."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m5",label:"5 solar masses",mass_solar:5,like:"a blue-white star",origin_category:"lowmass",optional:!0,stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:27e6,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},duration:{value:882e5,unit:"years",source:"Ekstr\xF6m et al. 2012, Grids of stellar models with rotation I: Models from 0.8 to 120 solar masses at solar metallicity (Z = 0.014), A&A 537, A146 (arXiv:1110.5049), Table 2: the 5 solar mass model without rotation, tH = 88.193 million years (the duration of the phase); checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026. The earlier figure was 100,000,000 years."},radius:{value:3,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},surface_temperature:{value:16e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:13e7,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},duration:{value:194e5,unit:"years",source:"Ekstr\xF6m et al. 2012, Grids of stellar models with rotation I: Models from 0.8 to 120 solar masses at solar metallicity (Z = 0.014), A&A 537, A146 (arXiv:1110.5049), Table 2: the 5 solar mass model without rotation, tHe = 19.380 million years (the duration of the phase); checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026. The earlier figure was 20,000,000 years."},note:"Like the Sun, this star never gets hot enough to burn carbon.",radius:{value:40,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},surface_temperature:{value:5e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:1,unit:"solar masses",source:"calculated from Cummings et al. 2018, The White Dwarf Initial-Final Mass Relation for Progenitor Stars From 0.85 to 7.5 solar masses (arXiv:1809.01673), equations 3 and 6: for a star of 5 solar masses, 0.98 solar masses (PARSEC-based fit) and 1.01 (MIST-based fit), with a scatter of 0.06 solar masses; checked 2026-11-30",status:"calculated",note:"Checked 2026-11-30: no source found yet for the white dwarf mass left by a star of 5 solar masses. Second source check, 30 November 2026. The earlier figure was 0.9 solar masses."},remnant_radius:{value:5600,unit:"km",source:"Bond, Bergeron and B\xE9dard 2017, Astrophysical Implications of a New Dynamical Mass for the Nearby White Dwarf 40 Eridani B, ApJ 848, 16 (arXiv:1709.00478), Table 1: Sirius B, a white dwarf of 1.018 solar masses, has a radius of 0.008098 solar radii (5,630 km with the IAU nominal solar radius), rounded to 5,600 km; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives radii only in a graph. Second source check, 30 November 2026: Sirius B has almost the mass this star leaves (1.0 solar masses). The earlier figure was 6,000 km."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m15",label:"15 solar masses",mass_solar:15,like:"a blue giant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:35e6,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:11e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:4.5,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 4.50, log L/L_sun = 4.27 at the start of hydrogen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 6 solar radii. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."},surface_temperature:{value:32e3,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 4.50 at the start of hydrogen burning; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Astronomy 2e, Table 22.1 gives 29,200 K for a B0 main-sequence star of 16 solar masses. Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 30,000 K. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:18e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:700,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 3.56, log L/L_sun = 4.89 at the end of helium burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 500 solar radii. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."},surface_temperature:{value:3600,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 3.56 at the end of helium burning; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 4,000 K. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:81e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30. The earlier figure was 830 million K.",status:"sourced"},duration:{value:2e3,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:16e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:.7,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:19e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2.6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:33e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:18,unit:"days",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261): acceptable remnant neutron-star masses are about 1.4 solar masses; NICER measured 1.34 and 1.44 solar masses for PSR J0030+0451 (arXiv:1912.05702, 1912.05705); checked 2026-11-30",status:"sourced"},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30"}},{id:"m25",label:"25 solar masses",mass_solar:25,like:"a blue supergiant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (5 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:7e6,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:8,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."},surface_temperature:{value:37e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (20 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:5e5,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."},surface_temperature:{value:3800,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (80 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:600,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (150 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (200 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:6,unit:"months",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (350 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"days",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"the typical neutron star mass: Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261), about 1.4 solar masses; checked 2026-11-30",status:"to-verify",note:"A typical figure, as for the 15 solar mass star; a 25 solar mass star may leave a somewhat heavier neutron star."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30",note:"Changed on 30 November 2026 from a black hole (a placeholder of 5 solar masses), so the tool agrees with the textbook; the black hole now comes from the 60 solar mass star."},optional:!0},{id:"m60",label:"60 solar masses",mass_solar:60,like:"a very massive blue star",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:382e4,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:9.7,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69, log L/L_sun = 5.69 at the start of hydrogen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:49e3,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69 at the start of hydrogen burning; checked 2026-11-30",status:"sourced"},note:"Near the end of this stage the star swells to about 450 solar radii and cools to about 8,100 K, and strong winds carry off much of its mass.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 3.91 and log L/L_sun = 5.90 at the end of hydrogen burning, mass 41.5 solar masses left of 60."},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:352e3,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.86,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23, log L/L_sun = 5.74 at the end of helium burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:17e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23 at the end of helium burning; checked 2026-11-30",status:"sourced"},envelope:"He",remark:"The winds have now blown away all of the star's hydrogen. What is left is a Wolf-Rayet star: a small, very hot star made mostly of helium.",remark_source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: at the end of helium burning the hydrogen-rich envelope is gone (bare helium core, 17.0 solar masses left)."},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:180,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.61,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33, log L/L_sun = 5.84 at the end of carbon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:21e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33 at the end of carbon burning; checked 2026-11-30",status:"sourced"},envelope:"He",note:"The star is now smaller than the Sun, yet it shines about 700,000 times as brightly.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log L/L_sun = 5.84 at the end of carbon burning."},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:39,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.106 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of neon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of neon burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:35,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.095 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of oxygen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of oxygen burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:6.4,unit:"hours",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 7.32 \xD7 10^-4 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of silicon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of silicon burning; checked 2026-11-30",status:"sourced"},envelope:"He"}],ending:{event:"core-collapse supernova",remnant:"black hole",remnant_mass:{value:17,unit:"solar masses",source:"the star's whole final mass, 17.0 solar masses, in Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"to-verify",note:"An upper limit: Limongi and Chieffi assume stars above 25 solar masses collapse whole into a black hole. If the star explodes, as the tool shows, the black hole is lighter. The reviewer sets this."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of more than 40 solar masses end in a supernova explosion that leaves a black hole; checked 2026-11-30",note:"Models differ: Limongi and Chieffi 2018 (arXiv:1805.09640) assume that stars above 25 solar masses collapse whole into a black hole, without a supernova."}}]};var $l={_about:{what:"Every nuclear equation the tool shows. Terms with 's' are nuclides (symbol, mass number A, atomic number Z, coefficient n); terms with 'p' are particles. 'blank' names the term and the part hidden for the student in the nuclear-equation modes.",particles:{positron:{A:0,Z:1},electron:{A:0,Z:-1},neutrino:{A:0,Z:0},antineutrino:{A:0,Z:0},gamma:{A:0,Z:0}}},reactions:[{id:"pp1",stage:"hydrogen-pp",kind:"fusion",label:"Two protons fuse; one becomes a neutron by positron emission",lhs:[{s:"H",A:1,Z:1,n:2}],rhs:[{s:"H",A:2,Z:1,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:1.442,q_kJ_per_mol:1392e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"pp2",stage:"hydrogen-pp",kind:"fusion",label:"Deuterium captures a proton",lhs:[{s:"H",A:2,Z:1,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"He",A:3,Z:2,n:1},{p:"gamma",n:1}],q_MeV:5.493,q_kJ_per_mol:53e7,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"pp3",stage:"hydrogen-pp",kind:"fusion",label:"Two helium-3 nuclei make helium-4 and return two protons",lhs:[{s:"He",A:3,Z:2,n:2}],rhs:[{s:"He",A:4,Z:2,n:1},{s:"H",A:1,Z:1,n:2}],q_MeV:12.86,q_kJ_per_mol:1241e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"ppnet",stage:"hydrogen-pp",kind:"net",label:"Net result of hydrogen burning",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to 2 x pp1 + 2 x pp2 + pp3. The check script confirms the sum."},{id:"cno1",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-12 captures a proton",lhs:[{s:"C",A:12,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:13,Z:7,n:1},{p:"gamma",n:1}],q_MeV:1.943,q_kJ_per_mol:1875e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno2",stage:"hydrogen-cno",kind:"decay",label:"Nitrogen-13 decays by positron emission",lhs:[{s:"N",A:13,Z:7,n:1}],rhs:[{s:"C",A:13,Z:6,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.22,q_kJ_per_mol:2142e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno3",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-13 captures a proton",lhs:[{s:"C",A:13,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:14,Z:7,n:1},{p:"gamma",n:1}],q_MeV:7.551,q_kJ_per_mol:7285e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"cno4",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-14 captures a proton (the slowest step)",lhs:[{s:"N",A:14,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"O",A:15,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.297,q_kJ_per_mol:704e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno5",stage:"hydrogen-cno",kind:"decay",label:"Oxygen-15 decays by positron emission",lhs:[{s:"O",A:15,Z:8,n:1}],rhs:[{s:"N",A:15,Z:7,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.754,q_kJ_per_mol:2657e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno6",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-15 captures a proton and releases helium-4; carbon-12 is returned",lhs:[{s:"N",A:15,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.965,q_kJ_per_mol:4791e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:1,hide:"symbol"}},{id:"cnonet",stage:"hydrogen-cno",kind:"net",label:"Net result of the CNO cycle: carbon is a catalyst",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to the sum of cno1 to cno6. The check script confirms the sum."},{id:"he1",stage:"helium",kind:"fusion",label:"Two helium-4 nuclei form beryllium-8, which is unstable",lhs:[{s:"He",A:4,Z:2,n:2}],rhs:[{s:"Be",A:8,Z:4,n:1}],q_MeV:-.092,q_kJ_per_mol:-8861e3,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Slightly endothermic: beryllium-8 falls apart again unless a third helium-4 arrives first."},{id:"he2",stage:"helium",kind:"fusion",label:"Beryllium-8 captures a third helium-4",lhs:[{s:"Be",A:8,Z:4,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.367,q_kJ_per_mol:7108e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"henet",stage:"helium",kind:"net",label:"Net result: the triple-alpha process",lhs:[{s:"He",A:4,Z:2,n:3}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.275,q_kJ_per_mol:7019e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to he1 + he2."},{id:"he3",stage:"helium",kind:"fusion",label:"Carbon-12 captures helium-4",lhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.162,q_kJ_per_mol:691e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c1",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make neon-20 and helium-4",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.617,q_kJ_per_mol:4455e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c2",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make sodium-23 and a proton",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Na",A:23,Z:11,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:2.241,q_kJ_per_mol:2162e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"c3",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make magnesium-23 and a neutron",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Mg",A:23,Z:12,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:-2.598,q_kJ_per_mol:-2506e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic branch; optional in the tool."},{id:"ne1",stage:"neon",kind:"photodisintegration",label:"A gamma ray breaks neon-20 into oxygen-16 and helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{p:"gamma",n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:-4.73,q_kJ_per_mol:-4564e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Endothermic. The helium-4 released is captured by another neon-20 (ne2), and the pair together release energy."},{id:"ne2",stage:"neon",kind:"fusion",label:"Neon-20 captures helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Mg",A:24,Z:12,n:1},{p:"gamma",n:1}],q_MeV:9.317,q_kJ_per_mol:8989e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o1",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make silicon-28 and helium-4",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:9.594,q_kJ_per_mol:9257e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"o2",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make phosphorus-31 and a proton",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"P",A:31,Z:15,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:7.678,q_kJ_per_mol:7408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o3",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make sulfur-31 and a neutron",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"S",A:31,Z:16,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:1.497,q_kJ_per_mol:1445e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si1",stage:"silicon",kind:"fusion",label:"Silicon-28 captures helium-4",lhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"S",A:32,Z:16,n:1},{p:"gamma",n:1}],q_MeV:6.948,q_kJ_per_mol:6703e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Simplification: real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The ladder shows the net climb to nickel-56."},{id:"si2",stage:"silicon",kind:"fusion",label:"Sulfur-32 captures helium-4",lhs:[{s:"S",A:32,Z:16,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ar",A:36,Z:18,n:1},{p:"gamma",n:1}],q_MeV:6.641,q_kJ_per_mol:6408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si3",stage:"silicon",kind:"fusion",label:"Argon-36 captures helium-4",lhs:[{s:"Ar",A:36,Z:18,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ca",A:40,Z:20,n:1},{p:"gamma",n:1}],q_MeV:7.04,q_kJ_per_mol:6792e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si4",stage:"silicon",kind:"fusion",label:"Calcium-40 captures helium-4",lhs:[{s:"Ca",A:40,Z:20,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ti",A:44,Z:22,n:1},{p:"gamma",n:1}],q_MeV:5.127,q_kJ_per_mol:4947e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"si5",stage:"silicon",kind:"fusion",label:"Titanium-44 captures helium-4",lhs:[{s:"Ti",A:44,Z:22,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Cr",A:48,Z:24,n:1},{p:"gamma",n:1}],q_MeV:7.698,q_kJ_per_mol:7427e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si6",stage:"silicon",kind:"fusion",label:"Chromium-48 captures helium-4",lhs:[{s:"Cr",A:48,Z:24,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Fe",A:52,Z:26,n:1},{p:"gamma",n:1}],q_MeV:7.935,q_kJ_per_mol:7656e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si7",stage:"silicon",kind:"fusion",label:"Iron-52 captures helium-4",lhs:[{s:"Fe",A:52,Z:26,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ni",A:56,Z:28,n:1},{p:"gamma",n:1}],q_MeV:8,q_kJ_per_mol:7719e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"ec1",stage:"collapse",kind:"electron-capture",label:"Electrons are forced into protons, making neutrons",lhs:[{s:"H",A:1,Z:1,n:1},{p:"electron",n:1}],rhs:[{s:"n",A:1,Z:0,n:1},{p:"neutrino",n:1}],q_MeV:-.782,q_kJ_per_mol:-7549e4,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic for free protons; in the collapsing core the electrons have the energy to do it."},{id:"d1",stage:"supernova",kind:"decay",label:"Nickel-56 decays to cobalt-56 by electron capture",lhs:[{s:"Ni",A:56,Z:28,n:1},{p:"electron",n:1}],rhs:[{s:"Co",A:56,Z:27,n:1},{p:"neutrino",n:1}],q_MeV:2.133,q_kJ_per_mol:2058e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Electron capture is the main channel. The atomic-number bookkeeping is the same as for positron emission. Reviewer to decide which form the tool shows."},{id:"d2",stage:"supernova",kind:"decay",label:"Cobalt-56 decays to iron-56",lhs:[{s:"Co",A:56,Z:27,n:1},{p:"electron",n:1}],rhs:[{s:"Fe",A:56,Z:26,n:1},{p:"neutrino",n:1}],q_MeV:4.567,q_kJ_per_mol:4406e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Mostly electron capture, with a positron-emission branch."},{id:"n1",stage:"beyond-iron",kind:"neutron-capture",label:"Iron-58 captures a neutron",lhs:[{s:"Fe",A:58,Z:26,n:1},{s:"n",A:1,Z:0,n:1}],rhs:[{s:"Fe",A:59,Z:26,n:1},{p:"gamma",n:1}],q_MeV:6.581,q_kJ_per_mol:635e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"n2",stage:"beyond-iron",kind:"decay",label:"Iron-59 decays by beta emission to cobalt-59",lhs:[{s:"Fe",A:59,Z:26,n:1}],rhs:[{s:"Co",A:59,Z:27,n:1},{p:"electron",n:1},{p:"antineutrino",n:1}],q_MeV:1.565,q_kJ_per_mol:151e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}}]};var mp={_about:{what:"Atomic masses in unified atomic mass units (u). Atomic, not nuclear: electrons are included.",source:"periodictable Python package v2.1.0 (NIST isotope mass data)",status:"sourced",u_to_MeV:931.49410372,u_to_MeV_note:"CODATA 2022 (NIST), checked 2026-11-30; was 931.49410242 (CODATA 2018)."},"H-1":{symbol:"H",A:1,Z:1,mass_u:1.0078250319},"H-2":{symbol:"H",A:2,Z:1,mass_u:2.01410177784},"He-3":{symbol:"He",A:3,Z:2,mass_u:3.01602932197},"He-4":{symbol:"He",A:4,Z:2,mass_u:4.00260325413},"Be-8":{symbol:"Be",A:8,Z:4,mass_u:8.0053051},"C-12":{symbol:"C",A:12,Z:6,mass_u:12},"C-13":{symbol:"C",A:13,Z:6,mass_u:13.00335483534},"N-13":{symbol:"N",A:13,Z:7,mass_u:13.00573861},"N-14":{symbol:"N",A:14,Z:7,mass_u:14.00307400425},"N-15":{symbol:"N",A:15,Z:7,mass_u:15.0001088983},"O-15":{symbol:"O",A:15,Z:8,mass_u:15.0030656},"O-16":{symbol:"O",A:16,Z:8,mass_u:15.9949146193},"Ne-20":{symbol:"Ne",A:20,Z:10,mass_u:19.9924401753},"Na-23":{symbol:"Na",A:23,Z:11,mass_u:22.989769282},"Mg-23":{symbol:"Mg",A:23,Z:12,mass_u:22.99412377},"Mg-24":{symbol:"Mg",A:24,Z:12,mass_u:23.985041689},"Si-28":{symbol:"Si",A:28,Z:14,mass_u:27.9769265344},"P-31":{symbol:"P",A:31,Z:15,mass_u:30.9737619977},"S-31":{symbol:"S",A:31,Z:16,mass_u:30.979557},"S-32":{symbol:"S",A:32,Z:16,mass_u:31.9720711735},"Ar-36":{symbol:"Ar",A:36,Z:18,mass_u:35.967545106},"Ca-40":{symbol:"Ca",A:40,Z:20,mass_u:39.962590851},"Ti-44":{symbol:"Ti",A:44,Z:22,mass_u:43.9596899},"Cr-48":{symbol:"Cr",A:48,Z:24,mass_u:47.954029},"Fe-52":{symbol:"Fe",A:52,Z:26,mass_u:51.94811336},"Ni-56":{symbol:"Ni",A:56,Z:28,mass_u:55.9421278},"Co-56":{symbol:"Co",A:56,Z:27,mass_u:55.939838},"Fe-56":{symbol:"Fe",A:56,Z:26,mass_u:55.93493554},"Fe-58":{symbol:"Fe",A:58,Z:26,mass_u:57.9332736},"Fe-59":{symbol:"Fe",A:59,Z:26,mass_u:58.9348735},"Co-59":{symbol:"Co",A:59,Z:27,mass_u:58.9331935},n:{symbol:"n",A:1,Z:0,mass_u:1.00866491606}};var Iu={constants:{speed_of_light:{value:299792458,unit:"m/s",source:"SI definition (exact)",status:"sourced"},gravitational_constant:{value:66743e-15,unit:"m^3 kg^-1 s^-2",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (unchanged from CODATA 2018)",status:"sourced"},solar_mass:{value:198841e25,unit:"kg",source:"IAU 2015 Resolution B3 nominal (GM)_sun = 1.3271244 \xD7 10^20 m^3 s^-2 (arXiv:1510.07674) divided by CODATA 2022 G = 6.67430 \xD7 10^-11 m^3 kg^-1 s^-2, checked 2026-11-30. The earlier value, 1.98847 \xD7 10^30 kg, used the older CODATA 2014 G.",status:"calculated"},solar_radius:{value:695700,unit:"km",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: 6.957 \xD7 10^8 m",status:"sourced"},sun_surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: effective temperature 5772 K; added during the build",status:"sourced"},earth_radius:{value:6371,unit:"km",source:"NASA Earth Fact Sheet, volumetric mean radius 6371.000 km (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html), checked 2026-11-30",status:"sourced"},avogadro:{value:602214076e15,unit:"1/mol",source:"SI definition (exact)",status:"sourced"},MeV_to_J:{value:1602176634e-22,unit:"J/MeV",source:"SI definition (exact)",status:"sourced"},u_to_MeV:{value:931.49410372,unit:"MeV/u",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (atomic mass constant energy equivalent in MeV; CODATA 2018 gave 931.49410242)",status:"sourced"},keV_to_K:{value:116e5,unit:"K/keV",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},wien_constant:{value:.002897771955,unit:"m K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact)",status:"sourced"},hydrogen_fusion_energy:{value:26.73,unit:"MeV per helium-4 nucleus formed",source:"University of Maryland ASTR 406 lecture 6; the check script recomputes it from masses",status:"sourced"},hydrogen_fusion_per_mol_he:{value:2579e6,unit:"kJ/mol of helium-4 formed",source:"calculated from 26.73 MeV",status:"calculated"},hydrogen_fusion_per_g_h:{value:6397e5,unit:"kJ/g of hydrogen fused",source:"calculated from 26.73 MeV and 1.00794 g/mol",status:"calculated"},h2_combustion_molar:{value:285.8,unit:"kJ/mol of H2 burned to liquid water",source:"NIST Chemistry WebBook, water: standard enthalpy of formation of the liquid, -285.830 \xB1 0.040 kJ/mol (CODATA review, Cox, Wagman et al. 1984), checked 2026-11-30",status:"sourced"},h2_combustion_per_g:{value:141.8,unit:"kJ/g of hydrogen burned",source:"calculated from 285.8 kJ/mol",status:"calculated"},fusion_to_combustion_ratio:{value:451e4,unit:"times (per gram of hydrogen)",source:"calculated",status:"calculated"},ni56_half_life:{value:6.1,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},co56_half_life:{value:77,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},low_high_mass_boundary:{value:8,unit:"solar masses (starting mass)",source:"NASA, The Lives, Times, and Deaths of Stars",status:"sourced"},black_hole_boundary:{value:40,unit:"solar masses (starting mass)",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses leave a neutron star; stars of more than 40 solar masses end in a supernova explosion that leaves a black hole; checked 2026-11-30",status:"sourced",note:"A textbook rule of thumb, the one the tool follows for its stars. Models differ: Limongi and Chieffi 2018 (arXiv:1805.09640) have stars above 25 solar masses collapse whole into a black hole. Added for the pre-lab."},chandrasekhar_limit:{value:1.44,unit:"solar masses",source:"Britannica, Chandrasekhar limit",status:"sourced"},neutron_star_max_core:{value:[2,3],unit:"solar masses (range)",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"The page says a remnant core below two to three solar masses stays a neutron star."},horizon_radius_per_solar_mass:{value:2.953,unit:"km per solar mass",source:"calculated from r_s = 2GM/c^2",status:"calculated"},white_dwarf_radius:{value:8600,unit:"km",source:"Bond, Bergeron and B\xE9dard 2017, Astrophysical Implications of a New Dynamical Mass for the Nearby White Dwarf 40 Eridani B, ApJ 848, 16 (arXiv:1709.00478), Table 1: Procyon B, a white dwarf of 0.592 solar masses (the closest measured mass to the tool's 0.57), has a radius of 0.01232 solar radii (8,570 km with the IAU nominal solar radius), rounded to 8,600 km; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives the radius only in a graph. No numeric source found yet for a white dwarf of 0.6 solar masses. Second source check, 30 November 2026: the same table gives 40 Eridani B (0.573 solar masses, hotter) 0.01308 solar radii, about 9,100 km. The earlier figure was 7,000 km."},neutron_star_radius:{value:13,unit:"km",source:"NICER radii of PSR J0030+0451, a neutron star of about 1.4 solar masses: 12.71 km (Riley et al. 2019, ApJL 887, L21; arXiv:1912.05702) and 13.02 km (Miller et al. 2019, ApJL 887, L24; arXiv:1912.05705), each about \xB11.2 km; rounded to 13 km, checked 2026-11-30. The earlier figure was 12 km.",status:"sourced"},tidal_example:{value:[2061e5,2061e-9],unit:"m/s^2 across a 2 m object at the horizon, for 10 and 1e8 solar masses",source:"Newtonian estimate 2GML/r^3, calculated",status:"calculated"},planck_constant:{value:662607015e-42,unit:"J s",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},boltzmann_constant:{value:1380649e-29,unit:"J/K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},hydrogen_molar_mass:{value:1.00794,unit:"g/mol",source:"standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build",status:"to-verify",note:"Checked 2026-11-30: 1.00794 lies inside the CIAAW standard atomic weight interval for hydrogen, [1.00784, 1.00811], in force since 2009 (ciaaw.org/hydrogen.htm). Most current textbooks print the conventional value 1.008; the owner may prefer it (DECISIONS.md)."},h2_molar_mass:{value:2.01588,unit:"g/mol",source:"calculated as 2 \xD7 hydrogen_molar_mass; added during the build",status:"calculated"},days_per_year:{value:365.25,unit:"days per year",source:"Julian year (IAU definition); added during the build",status:"to-verify",note:"The Julian year is defined as 365.25 days. The IAU page on units could not be fetched on 2026-11-30 (404), so the definition is not yet cited from a page. Second source check, 30 November 2026: the IAU pages on units have moved and the new ones were not found; still not cited from a page."},days_per_month:{value:30.4375,unit:"days per month",source:"calculated as days_per_year / 12; added during the build",status:"calculated"},visible_range:{value:[380,700],unit:"nm (range)",source:"NASA Science, Visible Light (science.nasa.gov/ems/09_visiblelight): \u201CTypically, the human eye can detect wavelengths from 380 to 700 nanometers\u201D; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Chemistry 2e (section 6.1) shows the visible range only in a figure, not in the text. Still to be checked. Second source check, 30 November 2026. The earlier figure was 380 to 750 nm."},display_rgb_wavelengths:{value:[610,550,465],unit:"nm (red, green, blue)",source:"rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement.",status:"draft"}},spectral_lines:{_about:{value:null,unit:"nm",source:"NIST Atomic Spectra Database, observed air wavelengths, checked 2026-11-30: H I 656.279, 486.135, 434.047 and 410.173 nm; Na I 588.995 and 589.592 nm; Ca II 393.366 and 396.847 nm; Mg I 518.360 nm (b1). Each value here rounds to these at 0.1 nm.",status:"sourced"},lines:[{element:"H",name:"H-alpha",nm:656.3},{element:"H",name:"H-beta",nm:486.1},{element:"H",name:"H-gamma",nm:434},{element:"H",name:"H-delta",nm:410.2},{element:"Na",name:"Na D2",nm:589},{element:"Na",name:"Na D1",nm:589.6},{element:"Ca",name:"Ca II K",nm:393.4},{element:"Ca",name:"Ca II H",nm:396.8},{element:"Mg",name:"Mg b",nm:518.4}]}};var gp={elements:[{Z:1,symbol:"H",name:"Hydrogen"},{Z:2,symbol:"He",name:"Helium"},{Z:3,symbol:"Li",name:"Lithium"},{Z:4,symbol:"Be",name:"Beryllium"},{Z:5,symbol:"B",name:"Boron"},{Z:6,symbol:"C",name:"Carbon"},{Z:7,symbol:"N",name:"Nitrogen"},{Z:8,symbol:"O",name:"Oxygen"},{Z:9,symbol:"F",name:"Fluorine"},{Z:10,symbol:"Ne",name:"Neon"},{Z:11,symbol:"Na",name:"Sodium"},{Z:12,symbol:"Mg",name:"Magnesium"},{Z:13,symbol:"Al",name:"Aluminum"},{Z:14,symbol:"Si",name:"Silicon"},{Z:15,symbol:"P",name:"Phosphorus"},{Z:16,symbol:"S",name:"Sulfur"},{Z:17,symbol:"Cl",name:"Chlorine"},{Z:18,symbol:"Ar",name:"Argon"},{Z:19,symbol:"K",name:"Potassium"},{Z:20,symbol:"Ca",name:"Calcium"},{Z:21,symbol:"Sc",name:"Scandium"},{Z:22,symbol:"Ti",name:"Titanium"},{Z:23,symbol:"V",name:"Vanadium"},{Z:24,symbol:"Cr",name:"Chromium"},{Z:25,symbol:"Mn",name:"Manganese"},{Z:26,symbol:"Fe",name:"Iron"},{Z:27,symbol:"Co",name:"Cobalt"},{Z:28,symbol:"Ni",name:"Nickel"},{Z:29,symbol:"Cu",name:"Copper"},{Z:30,symbol:"Zn",name:"Zinc"},{Z:31,symbol:"Ga",name:"Gallium"},{Z:32,symbol:"Ge",name:"Germanium"},{Z:33,symbol:"As",name:"Arsenic"},{Z:34,symbol:"Se",name:"Selenium"},{Z:35,symbol:"Br",name:"Bromine"},{Z:36,symbol:"Kr",name:"Krypton"},{Z:37,symbol:"Rb",name:"Rubidium"},{Z:38,symbol:"Sr",name:"Strontium"},{Z:39,symbol:"Y",name:"Yttrium"},{Z:40,symbol:"Zr",name:"Zirconium"},{Z:41,symbol:"Nb",name:"Niobium"},{Z:42,symbol:"Mo",name:"Molybdenum"},{Z:43,symbol:"Tc",name:"Technetium"},{Z:44,symbol:"Ru",name:"Ruthenium"},{Z:45,symbol:"Rh",name:"Rhodium"},{Z:46,symbol:"Pd",name:"Palladium"},{Z:47,symbol:"Ag",name:"Silver"},{Z:48,symbol:"Cd",name:"Cadmium"},{Z:49,symbol:"In",name:"Indium"},{Z:50,symbol:"Sn",name:"Tin"},{Z:51,symbol:"Sb",name:"Antimony"},{Z:52,symbol:"Te",name:"Tellurium"},{Z:53,symbol:"I",name:"Iodine"},{Z:54,symbol:"Xe",name:"Xenon"},{Z:55,symbol:"Cs",name:"Cesium"},{Z:56,symbol:"Ba",name:"Barium"},{Z:57,symbol:"La",name:"Lanthanum"},{Z:58,symbol:"Ce",name:"Cerium"},{Z:59,symbol:"Pr",name:"Praseodymium"},{Z:60,symbol:"Nd",name:"Neodymium"},{Z:61,symbol:"Pm",name:"Promethium"},{Z:62,symbol:"Sm",name:"Samarium"},{Z:63,symbol:"Eu",name:"Europium"},{Z:64,symbol:"Gd",name:"Gadolinium"},{Z:65,symbol:"Tb",name:"Terbium"},{Z:66,symbol:"Dy",name:"Dysprosium"},{Z:67,symbol:"Ho",name:"Holmium"},{Z:68,symbol:"Er",name:"Erbium"},{Z:69,symbol:"Tm",name:"Thulium"},{Z:70,symbol:"Yb",name:"Ytterbium"},{Z:71,symbol:"Lu",name:"Lutetium"},{Z:72,symbol:"Hf",name:"Hafnium"},{Z:73,symbol:"Ta",name:"Tantalum"},{Z:74,symbol:"W",name:"Tungsten"},{Z:75,symbol:"Re",name:"Rhenium"},{Z:76,symbol:"Os",name:"Osmium"},{Z:77,symbol:"Ir",name:"Iridium"},{Z:78,symbol:"Pt",name:"Platinum"},{Z:79,symbol:"Au",name:"Gold"},{Z:80,symbol:"Hg",name:"Mercury"},{Z:81,symbol:"Tl",name:"Thallium"},{Z:82,symbol:"Pb",name:"Lead"},{Z:83,symbol:"Bi",name:"Bismuth"},{Z:84,symbol:"Po",name:"Polonium"},{Z:85,symbol:"At",name:"Astatine"},{Z:86,symbol:"Rn",name:"Radon"},{Z:87,symbol:"Fr",name:"Francium"},{Z:88,symbol:"Ra",name:"Radium"},{Z:89,symbol:"Ac",name:"Actinium"},{Z:90,symbol:"Th",name:"Thorium"},{Z:91,symbol:"Pa",name:"Protactinium"},{Z:92,symbol:"U",name:"Uranium"},{Z:93,symbol:"Np",name:"Neptunium"},{Z:94,symbol:"Pu",name:"Plutonium"},{Z:95,symbol:"Am",name:"Americium"},{Z:96,symbol:"Cm",name:"Curium"},{Z:97,symbol:"Bk",name:"Berkelium"},{Z:98,symbol:"Cf",name:"Californium"},{Z:99,symbol:"Es",name:"Einsteinium"},{Z:100,symbol:"Fm",name:"Fermium"},{Z:101,symbol:"Md",name:"Mendelevium"},{Z:102,symbol:"No",name:"Nobelium"},{Z:103,symbol:"Lr",name:"Lawrencium"},{Z:104,symbol:"Rf",name:"Rutherfordium"},{Z:105,symbol:"Db",name:"Dubnium"},{Z:106,symbol:"Sg",name:"Seaborgium"},{Z:107,symbol:"Bh",name:"Bohrium"},{Z:108,symbol:"Hs",name:"Hassium"},{Z:109,symbol:"Mt",name:"Meitnerium"},{Z:110,symbol:"Ds",name:"Darmstadtium"},{Z:111,symbol:"Rg",name:"Roentgenium"},{Z:112,symbol:"Cn",name:"Copernicium"},{Z:113,symbol:"Nh",name:"Nihonium"},{Z:114,symbol:"Fl",name:"Flerovium"},{Z:115,symbol:"Mc",name:"Moscovium"},{Z:116,symbol:"Lv",name:"Livermorium"},{Z:117,symbol:"Ts",name:"Tennessine"},{Z:118,symbol:"Og",name:"Oganesson"}]};var vp={_about:{status:"sourced",what:"Cosmic source or sources of each element, the largest share first, with the share of each as measured from the chart.",source:"Transcribed on 30 November 2026 from Jennifer Johnson's chart The Origin of the Solar System Elements, in her post Origin of the Elements in the Solar System, SDSS blog, 9 January 2017 (blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/), full-size image of 3000 x 2100 pixels. The chart shows each source's approximate share as the area of its color in the element's cell; each share here is that measured area (tools/measure-origin-chart.py). Elements 93 to 118 are not on the chart.",license:"CC BY-SA 4.0 (this folder only); see LICENSE and CREDITS.md here.",accept_share:.25,accept_note:"In the Elements mode's closing questions, the main source is always right, and so is any other source with at least this share of the element. A source with a smaller share is listed but not accepted as the answer.",label_note:"In the comments on the post, Johnson writes that the color for merging neutron stars would most correctly be labeled r-process, since the site of the r-process is still debated; the chart labels it merging neutron stars, and so does the tool.",letter_share:.05,letter_note:"In the periodic table, a cell's letters mark each source with at least this share of the element; the element's card lists every source with its approximate share."},categories:{bigbang:"Big Bang fusion",cosmicray:"Cosmic ray fission",lowmass:"Dying low-mass stars",massive:"Exploding massive stars",whitedwarf:"Exploding white dwarfs",merger:"Merging neutron stars",none:"No stable isotopes (made by radioactive decay or in the laboratory)"},elements:[{Z:1,symbol:"H",sources:["bigbang"],shares:{bigbang:1}},{Z:2,symbol:"He",sources:["bigbang","lowmass","massive"],shares:{bigbang:.902,lowmass:.049,massive:.048}},{Z:3,symbol:"Li",sources:["lowmass","cosmicray","bigbang"],shares:{lowmass:.755,cosmicray:.148,bigbang:.097}},{Z:4,symbol:"Be",sources:["cosmicray"],shares:{cosmicray:1}},{Z:5,symbol:"B",sources:["cosmicray"],shares:{cosmicray:1}},{Z:6,symbol:"C",sources:["lowmass","massive"],shares:{lowmass:.769,massive:.231}},{Z:7,symbol:"N",sources:["lowmass","massive"],shares:{lowmass:.735,massive:.265}},{Z:8,symbol:"O",sources:["massive"],shares:{massive:1}},{Z:9,symbol:"F",sources:["massive"],shares:{massive:1}},{Z:10,symbol:"Ne",sources:["massive"],shares:{massive:1}},{Z:11,symbol:"Na",sources:["massive"],shares:{massive:1}},{Z:12,symbol:"Mg",sources:["massive","whitedwarf"],shares:{massive:.995,whitedwarf:.005}},{Z:13,symbol:"Al",sources:["massive","whitedwarf"],shares:{massive:.997,whitedwarf:.003}},{Z:14,symbol:"Si",sources:["massive","whitedwarf"],shares:{massive:.708,whitedwarf:.292}},{Z:15,symbol:"P",sources:["massive","whitedwarf"],shares:{massive:.975,whitedwarf:.025}},{Z:16,symbol:"S",sources:["massive","whitedwarf"],shares:{massive:.576,whitedwarf:.424}},{Z:17,symbol:"Cl",sources:["massive","whitedwarf"],shares:{massive:.843,whitedwarf:.157}},{Z:18,symbol:"Ar",sources:["massive","whitedwarf"],shares:{massive:.562,whitedwarf:.438}},{Z:19,symbol:"K",sources:["massive","whitedwarf"],shares:{massive:.824,whitedwarf:.176}},{Z:20,symbol:"Ca",sources:["massive","whitedwarf"],shares:{massive:.509,whitedwarf:.491},note:"About equal shares on the chart (exploding massive stars 51%, exploding white dwarfs 49% by area), so the order of the first two is uncertain."},{Z:21,symbol:"Sc",sources:["massive","whitedwarf"],shares:{massive:.813,whitedwarf:.187}},{Z:22,symbol:"Ti",sources:["whitedwarf","massive"],shares:{whitedwarf:.67,massive:.33}},{Z:23,symbol:"V",sources:["whitedwarf","massive"],shares:{whitedwarf:.76,massive:.24}},{Z:24,symbol:"Cr",sources:["whitedwarf","massive"],shares:{whitedwarf:.788,massive:.212}},{Z:25,symbol:"Mn",sources:["whitedwarf","massive"],shares:{whitedwarf:.831,massive:.169}},{Z:26,symbol:"Fe",sources:["whitedwarf","massive"],shares:{whitedwarf:.673,massive:.327}},{Z:27,symbol:"Co",sources:["whitedwarf","massive"],shares:{whitedwarf:.698,massive:.302}},{Z:28,symbol:"Ni",sources:["whitedwarf","massive"],shares:{whitedwarf:.719,massive:.281}},{Z:29,symbol:"Cu",sources:["whitedwarf","massive"],shares:{whitedwarf:.561,massive:.439}},{Z:30,symbol:"Zn",sources:["whitedwarf","massive"],shares:{whitedwarf:.55,massive:.45}},{Z:31,symbol:"Ga",sources:["massive"],shares:{massive:1}},{Z:32,symbol:"Ge",sources:["massive"],shares:{massive:1}},{Z:33,symbol:"As",sources:["massive"],shares:{massive:1}},{Z:34,symbol:"Se",sources:["massive"],shares:{massive:1}},{Z:35,symbol:"Br",sources:["massive"],shares:{massive:1}},{Z:36,symbol:"Kr",sources:["massive"],shares:{massive:1}},{Z:37,symbol:"Rb",sources:["massive"],shares:{massive:1}},{Z:38,symbol:"Sr",sources:["lowmass","massive"],shares:{lowmass:.909,massive:.091}},{Z:39,symbol:"Y",sources:["lowmass","massive"],shares:{lowmass:.935,massive:.065}},{Z:40,symbol:"Zr",sources:["lowmass","massive"],shares:{lowmass:.821,massive:.179}},{Z:41,symbol:"Nb",sources:["lowmass","merger"],shares:{lowmass:.881,merger:.119}},{Z:42,symbol:"Mo",sources:["lowmass","merger"],shares:{lowmass:.646,merger:.354}},{Z:43,symbol:"Tc",sources:["none"],shares:{none:1}},{Z:44,symbol:"Ru",sources:["merger","lowmass"],shares:{merger:.669,lowmass:.331}},{Z:45,symbol:"Rh",sources:["merger","lowmass"],shares:{merger:.86,lowmass:.14}},{Z:46,symbol:"Pd",sources:["merger","lowmass"],shares:{merger:.562,lowmass:.438}},{Z:47,symbol:"Ag",sources:["merger","lowmass"],shares:{merger:.811,lowmass:.189}},{Z:48,symbol:"Cd",sources:["lowmass","merger"],shares:{lowmass:.522,merger:.478},note:"About equal shares on the chart (dying low-mass stars 52%, merging neutron stars 48% by area), so the order of the first two is uncertain."},{Z:49,symbol:"In",sources:["merger","lowmass"],shares:{merger:.642,lowmass:.358}},{Z:50,symbol:"Sn",sources:["lowmass","merger"],shares:{lowmass:.728,merger:.272}},{Z:51,symbol:"Sb",sources:["merger","lowmass"],shares:{merger:.739,lowmass:.261}},{Z:52,symbol:"Te",sources:["lowmass","merger"],shares:{lowmass:.58,merger:.42}},{Z:53,symbol:"I",sources:["merger","lowmass"],shares:{merger:.964,lowmass:.036}},{Z:54,symbol:"Xe",sources:["merger","lowmass"],shares:{merger:.837,lowmass:.163}},{Z:55,symbol:"Cs",sources:["merger","lowmass"],shares:{merger:.84,lowmass:.16}},{Z:56,symbol:"Ba",sources:["lowmass","merger"],shares:{lowmass:.843,merger:.157}},{Z:57,symbol:"La",sources:["lowmass","merger"],shares:{lowmass:.606,merger:.394}},{Z:58,symbol:"Ce",sources:["lowmass","merger"],shares:{lowmass:.77,merger:.23}},{Z:59,symbol:"Pr",sources:["merger","lowmass"],shares:{merger:.507,lowmass:.493},note:"About equal shares on the chart (merging neutron stars 51%, dying low-mass stars 49% by area), so the order of the first two is uncertain."},{Z:60,symbol:"Nd",sources:["lowmass","merger"],shares:{lowmass:.601,merger:.399}},{Z:61,symbol:"Pm",sources:["none"],shares:{none:1}},{Z:62,symbol:"Sm",sources:["merger","lowmass"],shares:{merger:.714,lowmass:.286}},{Z:63,symbol:"Eu",sources:["merger","lowmass"],shares:{merger:.944,lowmass:.056}},{Z:64,symbol:"Gd",sources:["merger","lowmass"],shares:{merger:.838,lowmass:.162}},{Z:65,symbol:"Tb",sources:["merger","lowmass"],shares:{merger:.926,lowmass:.074}},{Z:66,symbol:"Dy",sources:["merger","lowmass"],shares:{merger:.847,lowmass:.153}},{Z:67,symbol:"Ho",sources:["merger","lowmass"],shares:{merger:.921,lowmass:.079}},{Z:68,symbol:"Er",sources:["merger","lowmass"],shares:{merger:.827,lowmass:.173}},{Z:69,symbol:"Tm",sources:["merger","lowmass"],shares:{merger:.862,lowmass:.138}},{Z:70,symbol:"Yb",sources:["merger","lowmass"],shares:{merger:.7,lowmass:.3}},{Z:71,symbol:"Lu",sources:["merger","lowmass"],shares:{merger:.804,lowmass:.196}},{Z:72,symbol:"Hf",sources:["lowmass","merger"],shares:{lowmass:.558,merger:.442}},{Z:73,symbol:"Ta",sources:["merger","lowmass"],shares:{merger:.575,lowmass:.425}},{Z:74,symbol:"W",sources:["lowmass","merger"],shares:{lowmass:.549,merger:.451},note:"About equal shares on the chart (dying low-mass stars 55%, merging neutron stars 45% by area), so the order of the first two is uncertain."},{Z:75,symbol:"Re",sources:["merger","lowmass"],shares:{merger:.9,lowmass:.1}},{Z:76,symbol:"Os",sources:["merger","lowmass"],shares:{merger:.913,lowmass:.087}},{Z:77,symbol:"Ir",sources:["merger","lowmass"],shares:{merger:.992,lowmass:.008}},{Z:78,symbol:"Pt",sources:["merger","lowmass"],shares:{merger:.957,lowmass:.043}},{Z:79,symbol:"Au",sources:["merger","lowmass"],shares:{merger:.931,lowmass:.069}},{Z:80,symbol:"Hg",sources:["lowmass","merger"],shares:{lowmass:.636,merger:.364}},{Z:81,symbol:"Tl",sources:["lowmass","merger"],shares:{lowmass:.78,merger:.22}},{Z:82,symbol:"Pb",sources:["lowmass","merger"],shares:{lowmass:.493,merger:.507},note:"The chart splits the cell about evenly (merging neutron stars 51%, dying low-mass stars 49% by area); the post's text says dying low-mass stars make most of the lead in the solar system, so they are listed first."},{Z:83,symbol:"Bi",sources:["merger","lowmass"],shares:{merger:.998,lowmass:.002}},{Z:84,symbol:"Po",sources:["merger"],shares:{merger:1}},{Z:85,symbol:"At",sources:["merger"],shares:{merger:1}},{Z:86,symbol:"Rn",sources:["merger"],shares:{merger:1}},{Z:87,symbol:"Fr",sources:["merger"],shares:{merger:1}},{Z:88,symbol:"Ra",sources:["merger"],shares:{merger:1}},{Z:89,symbol:"Ac",sources:["merger"],shares:{merger:1}},{Z:90,symbol:"Th",sources:["merger"],shares:{merger:1}},{Z:91,symbol:"Pa",sources:["merger"],shares:{merger:1}},{Z:92,symbol:"U",sources:["merger"],shares:{merger:1}},{Z:93,symbol:"Np",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:94,symbol:"Pu",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:95,symbol:"Am",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:96,symbol:"Cm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:97,symbol:"Bk",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:98,symbol:"Cf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:99,symbol:"Es",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:100,symbol:"Fm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:101,symbol:"Md",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:102,symbol:"No",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:103,symbol:"Lr",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:104,symbol:"Rf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:105,symbol:"Db",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:106,symbol:"Sg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:107,symbol:"Bh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:108,symbol:"Hs",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:109,symbol:"Mt",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:110,symbol:"Ds",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:111,symbol:"Rg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:112,symbol:"Cn",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:113,symbol:"Nh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:114,symbol:"Fl",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:115,symbol:"Mc",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:116,symbol:"Lv",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:117,symbol:"Ts",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:118,symbol:"Og",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."}]};var yp={title:"Star to Black Hole",title_note:"Working title. Change it here only; nothing else in the repository spells it out.",modes:{elements:{label:"Elements",for:"Introductory chemistry: the periodic table",extra_credit_points:3,code_prefix:"BE",code_secret:"K1oE8E3vCARzFefNm9m9SadY"},nuclear:{label:"Nuclear equations",for:"Introductory chemistry: nuclear chemistry",extra_credit_points:3,code_prefix:"BN",code_secret:"A9davwtRhmTABaUvkrBLymnv"},genchem:{label:"Energy and light",for:"General Chemistry I",extra_credit_points:6,code_prefix:"BG",code_secret:"uSFXXxprJBqUgf4wgTZ7tEMj"}},extra_credit_note:"Owner's first figure is 6 points for the whole tool, possibly more later. Split here as 3 + 3 for the two introductory visits and 6 for General Chemistry I. The owner confirms or changes these numbers.",features:{completion_code:!0,code_registered:!1,code_note:"Same scheme as the owner's other games. The three prefixes and secrets are new and are not yet in the instructor's private checker; set code_registered to true once they are."},prelab_minutes:15,minutes_per_star:15,minutes_note:"minutes_per_star is an estimate written during the build for the pre-lab's 'Before you start' (about 30 equations and questions per massive star). The owner adjusts it."};var _p={_about:{status:"draft",source:"Written during the first build from the ideas in HANDOFF.md and the other data files. Not yet read by the owner or the physics reviewer.",what:"Every sentence of science text the tool shows: captions, cards, feedback, questions, the 3D-view description and the About box. Words in braces are filled in by the tool from the other data files (a value and its unit, or a name). Formulas are TeX for KaTeX and take no tokens."},stages:{hydrogen:{name:"Hydrogen burning",short:"Hydrogen",remark:"This is by far the longest stage of the star's life."},helium:{name:"Helium burning",short:"Helium",remark:"With no hydrogen left in the core, the core shrinks and heats until helium can fuse. The outer layers swell and cool: the star becomes a giant."},carbon:{name:"Carbon burning",short:"Carbon",remark:"From here on each stage is shorter than the one before, by a wide margin."},neon:{name:"Neon burning",short:"Neon",remark:"Neon burning begins when gamma rays in the hot core break neon nuclei apart."},oxygen:{name:"Oxygen burning",short:"Oxygen",remark:"Each new fuel needs a hotter core than the one before."},silicon:{name:"Silicon burning",short:"Silicon",remark:"This is the last fusion stage. It builds the iron group, and then the core has no fuel left."}},stage_caption:"{stage}. The core, at about {core_temperature}, fuses {fuel} into {products}.",stage_duration:"This stage lasts {duration}.",endings:{nebula:{name:"The outer layers drift away",short:"Nebula",captions:[[0,"The core has run out of helium and never gets hot enough to burn carbon. The star's outer layers drift away into space as a glowing shell, a planetary nebula."],[.55,"What is left behind is the star's small, hot core."]]},whitedwarf:{name:"White dwarf",short:"White dwarf",captions:[[0,"The core that remains is a white dwarf: {remnant_mass} packed into a ball about {white_dwarf_radius} in radius."],[.5,"That is about the size of Earth, whose radius is {earth_radius}. The white dwarf no longer fuses anything; it cools slowly."]]},collapse:{name:"The core collapses",short:"Collapse",captions:[[0,"The core is now iron-group nuclei. Fusing them would absorb energy, so nothing is left to hold the core up against gravity."],[.4,"The core collapses. Electrons are forced into protons, turning them into neutrons and releasing neutrinos."]]},supernova:{name:"Supernova",short:"Supernova",captions:[[0,"The infalling layers rebound off the collapsed core and the star explodes as a supernova."],[.4,"Nickel-56 made in the explosion decays to cobalt-56 and then to iron-56. That decay keeps the expanding cloud glowing for months."]]},neutronstar:{name:"Neutron star",short:"Neutron star",captions:[[0,"Left behind is a neutron star: {remnant_mass} packed into a ball about {neutron_star_radius} in radius."],[.5,"It is made almost entirely of neutrons, the products of the electron capture in the collapsing core."]]},blackhole:{name:"Black hole",short:"Black hole",captions:[[0,"The collapsed core keeps collapsing. It becomes a black hole of {remnant_mass}: a region whose gravity is so strong that light cannot leave it."],[.5,"For a black hole that does not spin, the horizon radius is set by the mass. The black disc is an illustration: it bends the light of the stars behind it."]]},beyond:{name:"Beyond iron",short:"Beyond iron",captions:[[0,"Fusion stops at the iron group. Heavier elements are built another way: by neutron capture followed by beta decay."]]},summary:{name:"What your star made",short:"Summary",captions:[[0,"The run is over. The periodic table now shows what this star made, and what it could not."]]}},cards:{iron_limit:{title:"The iron-group limit",text:"Fusing nuclei heavier than the iron group absorbs energy instead of releasing it. The core is now made of iron-group nuclei, so it has no fuel left that releases energy, and nothing to hold it up against gravity."},iron_chart:{title:"Reaction energies by stage",text:"Each bar is one equation from this star's stages, in the order they appear. Bars above the line release energy; bars below it absorb energy. Energies are per reaction, in MeV. Energies come from atomic masses, so they include the energy released when positrons meet electrons."},pressure:{title:"Pressure against gravity",text:"Gravity pulls every layer of the star inward. The hot gas pushes outward. The ideal gas law, PV = nRT, says that for a fixed amount of gas in a fixed volume the pressure rises with the temperature: the hotter the core, the harder its gas pushes. While fusion keeps the core hot, the two balance.",after:"When a fuel runs out, the core cannot replace the energy it loses. Gravity squeezes it smaller, the squeezing heats it, and the hotter core can fuse the next fuel."},pauli:{title:"What holds up a white dwarf",text:"A white dwarf no longer fuses anything, so hot gas does not hold it up. Electrons do. The Pauli exclusion principle says no two electrons can be in the same state, so they cannot all crowd into the lowest energy states. Squeezed this close together, they resist being pushed any closer.",after:"This electron pressure can hold up a core of at most {chandrasekhar_limit}. A heavier core collapses further."},horizon:{title:"The horizon radius",text:"Nothing that crosses the horizon can come back out, not even light. For a black hole that does not spin, the horizon's radius depends only on the mass."},clock:{title:"Clocks near a black hole",text:"Seen by a distant observer, a clock close to a black hole runs slow. The plot shows the rate of such a clock against its distance, in horizon radii. Nothing in this tool is placed near the horizon; the plot is for thinking about it."},neutronstar:{title:"A neutron star",text:"The core that survives the explosion is made almost entirely of neutrons."},lightcurve:{title:"Why the supernova keeps glowing",text:"Nickel-56 decays with a half-life of {ni56_half_life} to cobalt-56, which decays with a half-life of {co56_half_life} to stable iron-56. The energy of these decays heats the expanding cloud. The curve shows the heating from both decays together, on a log scale."},beyond:{title:"How heavier elements are built",text:"A nucleus captures a neutron and becomes a heavier isotope of the same element. If that isotope is unstable, one of its neutrons can turn into a proton by beta decay: the mass number stays the same and the atomic number goes up by one, one place along the periodic table. Repeated many times, this builds elements such as gold."},endothermic:"This step absorbs energy: the products have more mass than the nuclei that went in. The heat of the core drives it.",net:"A net equation adds up the steps above it. It has no blank: read it and check that it balances.",no_item:"Nothing to answer at this point of the run. Every item of the run is listed below."},particles:{positron:{name:"positron",plural:"positrons",symbol:"e"},electron:{name:"electron",plural:"electrons",symbol:"e",emitted_name:"beta particle",emitted_plural:"beta particles"},neutrino:{name:"neutrino",plural:"neutrinos",symbol:"\u03BD"},antineutrino:{name:"antineutrino",plural:"antineutrinos",symbol:"\u03BD\u0304"},gamma:{name:"gamma ray",plural:"gamma rays",symbol:"\u03B3"},neutron:{name:"neutron",plural:"neutrons",symbol:"n"}},conversions:{positron:"Each positron given off means a proton turned into a neutron.",electron_emitted:"The beta particle given off means a neutron turned into a proton.",electron_captured:"Each electron captured turns a proton into a neutron."},nuclear:{prompt_A:"Fill in the mass number of the missing nucleus.",prompt_Z:"Fill in the atomic number of the missing nucleus.",prompt_symbol:"Fill in the symbol of the missing nucleus.",wrong_A:"With {guess}, the mass numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal.",wrong_Z:"With {guess}, the atomic numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal. A positron counts as +1 and a beta particle as \u22121.",wrong_symbol:"{guess} is {name}, atomic number {z}. The missing nucleus has atomic number {needed}. Which element is that?",unknown_symbol:"\u201C{guess}\u201D is not an element symbol. Use the atomic number of the missing nucleus and the periodic table.",worked_A:"Mass numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing mass number is {left} \u2212 {others} = {answer}.",worked_Z:"Atomic numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing atomic number is {left} \u2212 {others} = {answer}.",worked_symbol:"The missing nucleus has atomic number {answer_z}. Element {answer_z} is {name}, symbol {answer}.",check_A:"Mass numbers",check_Z:"Atomic numbers",balanced:"balanced",not_balanced:"not balanced yet"},elements:{question_protons:"How many protons does the new {nuclide} nucleus have?",question_neutrons:"How many neutrons does the new {nuclide} nucleus have?",hint_protons:"Count the protons on the left, then take away the protons in the other products. {conversion}",hint_neutrons:"The mass number is protons plus neutrons. Subtract the protons from the mass number.",worked_protons:"Protons on the left: {left}. Protons in the other products: {others}. {conversion} So the new nucleus has {answer} protons: it is {name}, atomic number {answer}.",worked_neutrons:"{nuclide} has mass number {a} and atomic number {z}, so it has {a} \u2212 {z} = {answer} neutrons.",right_protons:"Right: {answer} protons. That is the atomic number of {name}.",right_neutrons:"Right: {a} \u2212 {z} = {answer} neutrons.",question_free_neutron:"The proton has become a neutron. How many protons does a neutron have?",worked_free_neutron:"A neutron has no charge and is not a proton: its atomic number is 0, so it has 0 protons. The captured electron's charge cancelled the proton's.",right_free_neutron:"Right: a neutron has 0 protons.",before:"Before",after:"After"},halflife:{intro:"Two questions about the decays that keep the supernova glowing.",questions:[{id:"hl1",half_life:"ni56_half_life",nuclide:"nickel-56",half_lives:2,ask:"fraction",text:"Nickel-56 has a half-life of {half_life}. What fraction of the nickel-56 made in the explosion is left after {time}?",why:"{time} is {n} half-lives. Half is left after each one, so the fraction left is (1/2) raised to the power {n}: {answer}."},{id:"hl2",half_life:"co56_half_life",nuclide:"cobalt-56",half_lives:3,ask:"time",text:"Cobalt-56 has a half-life of {half_life}. How long does it take until one eighth of the cobalt-56 is left?",why:"One eighth is (1/2) \xD7 (1/2) \xD7 (1/2): three half-lives. 3 \xD7 {half_life} = {answer}."}]},origin_prompts:{intro:"Three questions to close. Answer each from the origin coloring of the periodic table.",questions:[{id:"o1",element:"Ca",text:"Where did the calcium in your bones come from?"},{id:"o2",element:"Fe",text:"Where did the iron in your blood come from?"},{id:"o3",element:"Au",text:"Where did the gold in a ring come from?"}],right:"Right. The origin data lists these sources for {name}, main source first: {sources}.",wrong:"Not this one. Turn on the origin coloring in the periodic table and find {name}."},summary:{made:"Your star made these elements by fusion:",released:"Released or made when this star dies (the origin data lists \u201C{category}\u201D as one of their sources):",cannot:"It could not make these, which need a different source:",none_category:"Elements with no stable isotopes are left out of the lists above."},periodic:{made_at:"Made by this star in {stage}.",released_at_end:"Released or made when this star dies.",not_made:"Not made by this star.",fuel_note:"This star starts with it as fuel."},view:{star:"{stage}: the star of {mass} appears {color} and its radius is about {radius}.",cutaway:"The cutaway shows the layers inside, from the outside in: {layers}. The thickness of the layers is not to scale.",nebula:"The outer layers drift away from the star as a glowing shell. The shell is an illustration, not to scale. In the middle is the star's small, hot core.",whitedwarf:"A small white dwarf, about {white_dwarf_radius} in radius, beside an outline of Earth for size.",collapse:"The star's core is collapsing.",supernova:"A bright flash and an expanding shell of gas: the supernova. The shell is an illustration, not to scale.",neutronstar:"A tiny, very hot neutron star, about {neutron_star_radius} in radius.",blackhole:"Illustration of a black hole: a black disc whose horizon radius is about {horizon_radius}. The stars behind it appear bent around it.",summary:"The star's remnant: {remnant}.",start:"A star like the Sun, shown for decoration while the graphics are checked.",zoom_out:"Zoomed out {factor}",zoom_in:"Zoomed in {factor}",not_to_scale:"Shell thickness not to scale",illustration:"Illustration",earth_label:"Earth, for size",layer_envelope:"Outer layers, mostly hydrogen",layer_envelope_he:"Outer layers, mostly helium",layer_core:"{fuel} fusing in the core",layer_shell:"{fuel} shell",layer_iron:"Iron-group core: no fuel left",shell_label:"Glowing shell",sound_note:"Sound is added for effect: space carries no sound.",sun_label:"The Sun, same scale",sun_tiny_label:"The Sun, same scale: here smaller than a dot",sun:"The Sun is drawn to the left at the same scale: this star is about {ratio} times as wide.",sun_tiny:"At this scale the Sun would be smaller than a dot, so a small ring marks where it would be: this star is about {ratio} times as wide.",sun_bigger:"The Sun is drawn to the left at the same scale: this star is now smaller than the Sun."},colors:{_note:"Words for the star's color by surface temperature, used in the text description of the view. Lower bound of each band in kelvin.",bands:[[0,"red"],[3700,"orange-red"],[4500,"orange"],[5300,"yellow"],[6e3,"yellow-white"],[7500,"white"],[1e4,"blue-white"],[25e3,"blue"]]},energy:{intro:"Fusing hydrogen into helium against burning hydrogen with oxygen, gram for gram.",fusion_step1:"Making helium from hydrogen releases {hydrogen_fusion_energy}.",fusion_step2:"Per mole of helium-4: multiply by the joules in one MeV and by Avogadro's number, then divide by 1000 J per kJ.",fusion_step3:"Per gram of hydrogen: one mole of helium-4 is made from {n} moles of hydrogen atoms.",burn_step1:"Burning hydrogen releases {h2_combustion_molar}.",burn_step2:"Per gram of hydrogen: one mole of H\u2082 has a mass of {h2_molar_mass}.",ratio:"Divide the two energies per gram.",note:"The fusion energy comes from atomic masses, so it includes the energy from positron annihilation; the energy carried off by neutrinos is not subtracted.",fusion_title:"Fusing hydrogen",burn_title:"Burning hydrogen",ratio_title:"Fusion against burning",equation_line:"Net equation",data_says:"The data file gives"},equation_energy:{title:"Energy of this step",mass_line:"Mass before \u2212 mass after",release:"This step releases energy.",absorb:"This step absorbs energy (the value is negative)."},light:{intro:"A star's color tells its surface temperature, and its dark lines tell what it is made of.",wien:"Wien's law gives the wavelength at which a glowing body is brightest. A hotter surface is brightest at a shorter wavelength, toward the blue; a cooler one toward the red.",outside_visible:"That wavelength is outside the visible range ({visible_range}). The visible light is still brightest toward the end of the spectrum nearer the peak, which tints the star's color that way.",spectrum:"Each element in the star's outer layers absorbs light at its own wavelengths, leaving dark lines. Match each line to the element that made it, using the laboratory wavelengths in the table.",spectrum_note:"The lines drawn are the ones in the data, all at the same strength. A real spectrum of this star would show them at different strengths.",right:"Right: {element} absorbs at {nm}.",wrong:"Not {element}. Compare the wavelength of the line with the table.",spectrum_colors_note:"Colors used to draw the visible spectrum, by wavelength in nm. Drawn for effect, not a color standard.",spectrum_colors:[[380,"#3a0a5e"],[420,"#4a1dd6"],[460,"#1d5cff"],[490,"#13c6e8"],[520,"#2fd84a"],[565,"#d6e81a"],[590,"#ffb21a"],[620,"#ff5a1a"],[680,"#d31010"],[750,"#4a0606"]],planck_title:"Brightness against wavelength",planck_description:"The glow of a body at {temp}, by wavelength from {from} to {to}. It is brightest at {peak}. The shaded band is visible light.",match_title:"Which element made this line?",table_title:"Laboratory wavelengths",line_prompt:"Line {n} is at {nm}. Which element made it?"},lightcurve:{x:"Days after the explosion",y:"Heating by radioactive decay (relative, log scale)",description:"Heating of the supernova cloud by the decay of nickel-56 and cobalt-56 over the first {days}. It falls quickly at first, while nickel-56 decays, then more slowly as cobalt-56 decays."},clockplot:{x:"Distance from the black hole, in horizon radii (log scale)",y:"Clock rate seen from far away",description:"Clock rate against distance. The rate is zero at the horizon, rises steeply to about 0.71 at two horizon radii and is close to 1 far away."},formulas:{q:"Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}",molar:"E_{\\text{per mol}} = Q \\times N_{A}",horizon:"r_{s} = \\dfrac{2GM}{c^{2}}",wien:"\\lambda_{\\max} = \\dfrac{b}{T}",ideal_gas:"PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}",halflife:"\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}",clock:"\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}",luminosity:"\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}"},about:["The stars, their stages, core temperatures and durations come from the data files. Many of these values are still marked \u201Cto verify\u201D: they are typical textbook figures waiting for a check.","The 3D view is an illustration. The star's size and color follow the radius and surface temperature in the data; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.","Reaction energies are calculated from atomic masses. Atomic masses include the electrons, so the energies include the energy released when positrons meet electrons. The energy carried off by neutrinos is not subtracted.","Real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The tool shows the net climb to nickel-56 as a ladder of helium-4 captures.","Which stars leave black holes depends on the model. The tool follows OpenStax Astronomy 2e: stars of 10 to 40 solar masses leave neutron stars, and heavier ones leave black holes. Some models (Limongi and Chieffi 2018) have stars above 25 solar masses collapse whole into a black hole, without a supernova.","The black hole is an illustration. The bending of starlight around it is drawn simply, and nothing is placed near its horizon.","The origin of each element is transcribed from Jennifer Johnson's chart \u201CThe Origin of the Solar System Elements\u201D (SDSS blog, 2017; CC BY-SA 4.0). The chart shows each source's approximate share as an area; the tool measured those areas."],tries:{right:"Right.",try_again:"Try again.",tries_left:"{n} of 3 tries used.",revealed:"Here is the worked answer. You can go on.",first:"Answer this one to go on. After three tries the worked answer is shown.",empty:"Type an answer first.",whole_number:"Type a whole number."},hr:{tab:"HR diagram",title:"The star on an HR diagram",intro:"An HR diagram, named after Hertzsprung and Russell, places a star by its surface temperature and its brightness. Hot stars are to the left and bright stars at the top. The line shows where this star goes as it ages; the dot shows where it is now.",how:"The brightness is worked out from the star's radius and surface temperature, in units of the Sun's:",x:"Surface temperature (K), hotter to the left",y:"Brightness, in Suns (log scale)",main_sequence:"Hydrogen burning (main sequence)",radius_line:"{r} solar radii",radius_line_one:"1 solar radius",sun:"Sun",others:"The other stars in the tool are drawn faintly for comparison. The dashed lines join stars of the same size.",gone:"The star has ended its life. What it leaves behind is far fainter and is not drawn here.",table_caption:"This star's stages on the diagram",col_stage:"Stage",col_temp:"Surface temperature",col_lum:"Brightness",col_radius:"Radius",times_sun:"{n} \xD7 the Sun",description:"HR diagram for the star of {mass}. It starts hydrogen burning at {t0}, {l0} times as bright as the Sun; its last stage, {last}, is at {t1}, {l1} times as bright as the Sun.",description_now:"Now: {stage}, at {t}, {l} times as bright as the Sun."}};var dn=fp.stars,Zt=Object.fromEntries($l.reactions.map(n=>[n.id,n])),Cw=$l.reactions,br=mp,ye=Iu.constants,Sr=Iu.spectral_lines,_i=gp.elements,mt=vp,En=yp,z=_p,bp=$l._about.particles,Gt=Object.fromEntries(_i.map(n=>[n.symbol,n])),Rw=Object.fromEntries(_i.map(n=>[n.Z,n])),xi=Object.fromEntries(mt.elements.map(n=>[n.Z,n]));var Ms=dn.filter(n=>!n.optional),bi=n=>n.ending&&n.ending.remnant_radius||ye.white_dwarf_radius,os=new Set(["to-verify","draft"]),xr=!1,Sp=n=>{xr=!!n},Ks=()=>xr,Mp="\u2212",J_={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},ql=n=>String(n).split("").map(e=>J_[e]||e).join(""),qt=n=>String(n).replace(/-/g,Mp),Pu=n=>n.indexOf(".")>=0?n.replace(/0+$/,"").replace(/\.$/,""):n;function Fe(n,e=4){if(n===0)return"0";let t=Math.abs(n),s=Math.max(0,e-1-Math.floor(Math.log10(t))),i=Pu(t.toFixed(Math.min(s,10))),[a,r]=i.split(".");return i=a.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(r?"."+r:""),(n<0?Mp:"")+i}function wp(n,e=3){let t=Math.floor(Math.log10(Math.abs(n))),s=n/Math.pow(10,t),i=Pu(s.toFixed(Math.max(0,e-1)));return Math.abs(parseFloat(i))>=10?{mant:Pu((s/10).toFixed(Math.max(0,e-1))),exp:t+1}:{mant:i,exp:t}}function It(n,e=3){let{mant:t,exp:s}=wp(n,e);return`${qt(t)} \xD7 10<sup>${qt(s)}</sup>`}function K_(n,e=3){let{mant:t,exp:s}=wp(n,e);return`${qt(t)} \xD7 10${ql(s)}`}function An(n,{sig:e=3,html:t=!1}={}){let s=Math.abs(n);return s!==0&&(s<.01||s>=1e12)?t?It(n,e):K_(n,e):s>=1e9?`${Fe(n/1e9,e)} billion`:s>=1e6?`${Fe(n/1e6,e)} million`:Fe(n,Math.max(e,Math.ceil(Math.log10(s+1e-9))))}function j_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>`<sup>${qt(t)}</sup>`).replace(/\bH2\b/g,"H<sub>2</sub>")}function Q_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>ql(t)).replace(/\bH2\b/g,"H\u2082")}function da(n){if(!n)return 1;let e=Math.abs(n).toExponential(12).split("e")[0].replace(".","").replace(/0+$/,"");return Math.max(1,Math.min(12,e.length))}var xp={"solar radii":"solar radius","solar masses":"solar mass",years:"year",months:"month",days:"day",hours:"hour"},Tp=n=>n.value===1&&xp[n.unit]?xp[n.unit]:n.unit||"";function Si(n,e={}){if(!n)return"";let t=Q_(Tp(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>An(i,{sig:da(i),...e})).join(" to ")} ${s}`.trim()}return`${An(n.value,{sig:da(n.value),...e})} ${t}`.trim()}function Ap(n,e={}){if(!n)return"";let t=j_(Tp(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>An(i,{sig:da(i),...e,html:!0})).join(" to ")} ${s}`.trim()}return`${An(n.value,{sig:da(n.value),...e,html:!0})} ${t}`.trim()}var Lu=[];function ex(n){return Lu.push(n),Lu.length-1}var Ep=n=>Lu[n];function dt(n,e={}){if(!n)return"";let t=ex(n),s=os.has(n.status),i=s&&xr?'<span class="rv-mark" aria-hidden="true">\u2691</span>':"",a=s&&xr?` <span class="rv">${n.status}: ${se(n.source||"")}</span>`:"";return`<button type="button" class="val" data-vref="${t}" aria-haspopup="dialog" title="About this value">${i}${Ap(n,e)}</button>${a}`}var se=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Pe(n,e={},{html:t=!1}={}){return String(n).replace(/\{([A-Za-z0-9_]+)\}/g,(s,i)=>{let a=i in e?e[i]:ye[i];return a===void 0?s:a&&typeof a=="object"&&"value"in a?(os.has(a.status)&&xr?"\u2691":"")+(t?Ap(a):Si(a)):String(a)})}var ws=n=>n.charAt(0).toUpperCase()+n.slice(1),Cp=n=>n>=.05?`about ${Math.round(n*100/5)*5}%`:"less than 5%",Dn=n=>Gt[n]?Gt[n].name.toLowerCase():n;function Mr(n,{side:e="rhs"}={}){if("p"in n){let t=z.particles[n.p];return n.p==="electron"&&e==="rhs"?n.n>1?t.emitted_plural:t.emitted_name:n.n>1?t.plural:t.name}return n.s==="n"?n.n>1?z.particles.neutron.plural:z.particles.neutron.name:`${Dn(n.s)}-${n.A}`}var pa=n=>"p"in n?bp[n.p].A:n.A,fa=n=>"p"in n?bp[n.p].Z:n.Z,tx=n=>"s"in n&&n.s!=="n";function wr(n,e){let t=n.map(s=>{let i=Mr(s,{side:e});return tx(s)?`${s.n} ${i} ${s.n>1?"nuclei":"nucleus"}`:`${s.n} ${i}`});return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function Nu(n){let e=0,t=0;for(let s of n)e+=pa(s)*s.n,t+=fa(s)*s.n;return{a:e,z:t}}function Du(n){if("p"in n)return 0;let e=n.s==="n"?"n":`${n.s}-${n.A}`;return br[e].mass_u*n.n}function Uu(n,e){let t=ye.planck_constant.value,s=ye.speed_of_light.value,i=ye.boltzmann_constant.value,a=n*1e-9;return 1/(Math.pow(a,5)*(Math.exp(t*s/(a*i*e))-1))}function Mi(n){let e=ye.display_rgb_wavelengths.value.map(s=>Uu(s,n)),t=Math.max(...e);return e.map(s=>s/t)}function Rp(n){let e=z.colors.bands[0][1];for(let[t,s]of z.colors.bands)n>=t&&(e=s);return e}function Ip(n){let e=n.unit;return/^year/.test(e)?n.value*ye.days_per_year.value:/^month/.test(e)?n.value*ye.days_per_month.value:/^day/.test(e)?n.value:/^hour/.test(e)?n.value/24:n.value}var Ou=n=>Math.min(1,Math.max(0,n)),Bt=n=>(n=Ou(n),n*n*(3-2*n)),Pt=(n,e,t)=>Ou((n-e)/(t-e)),Xl=(n,e,t)=>n+(e-n)*t,Zl=(n,e,t)=>Math.exp(Xl(Math.log(n),Math.log(e),t)),Tr=[1,.56,.43,.34,.27,.21,.15,.085],Fu={H:[.9,.42,.12],He:[.95,.72,.18],C:[.3,.7,.3],Ne:[.85,.25,.45],O:[.25,.5,.95],Si:[.6,.38,.9],Fe:[.45,.45,.48]},nx=[.42,.2,.08],sx=[.92,.95,1],ma=n=>({kind:"reaction",id:n,needs:!!Zt[n].blank});function Bu(n,e){let t=dn.find(h=>h.id===n),s=[],i=ye.solar_radius.value;t.stages.forEach((h,d)=>{let u=h.reactions.map(ma);e==="genchem"&&d===0&&u.unshift({kind:"card",id:"pressure"}),h.id==="silicon"&&u.push({kind:"card",id:"iron_limit"}),s.push({id:h.id,kind:"stage",stageIndex:d,stage:h,items:u,radiusKm:h.radius.value*i,temp:h.surface_temperature.value,name:z.stages[h.id].name,short:z.stages[h.id].short})});let a=t.ending.remnant,r=(h,d)=>({id:h,kind:h,items:d,name:z.endings[h].name,short:z.endings[h].short,ending:!0});if(a==="white dwarf")s.push(r("nebula",[])),s.push(r("whitedwarf",e==="genchem"?[{kind:"card",id:"pauli"}]:[]));else{s.push(r("collapse",[ma("ec1")]));let h=[ma("d1"),ma("d2"),{kind:"card",id:"lightcurve"}];if(e!=="elements")for(let d of z.halflife.questions)h.push({kind:"halflife",id:d.id,needs:!0});s.push(r("supernova",h)),a==="neutron star"?s.push(r("neutronstar",[{kind:"card",id:"neutronstar"}])):s.push(r("blackhole",[{kind:"card",id:"horizon"},...e==="genchem"?[{kind:"card",id:"clock"}]:[]]))}s.push(r("beyond",[{kind:"card",id:"beyond"},ma("n1"),ma("n2")]));let o=[{kind:"card",id:"summary"}];if(e==="elements")for(let h of z.origin_prompts.questions)o.push({kind:"origin",id:h.id,needs:!0});s.push(r("summary",o));for(let h of s){h.dur=h.kind==="stage"?12+1.6*h.items.length:{nebula:16,whitedwarf:13,collapse:11,supernova:16,neutronstar:13,blackhole:14,beyond:9,summary:6}[h.kind];let d=h.items.length,u=h.kind==="stage"?h.stageIndex===0?.12:.34:h.kind==="supernova"?.42:h.kind==="collapse"?.45:.3;h.items.forEach((p,v)=>{p.at=d===1?u:Xl(u,.94,v/(d-1)),p.beat=h,p.key=`${h.id}:${v}`})}let l=s.filter(h=>h.kind==="stage").pop(),c=s[0].radiusKm/1.1;for(let h of s){if(h.K0=c,h.kind==="stage"){let d=h.radiusKm/c;(d<.6||d>1.5)&&(c=h.radiusKm/1.1)}else h.kind==="whitedwarf"?c=bi(t).value/.5:h.kind==="neutronstar"?c=ye.neutron_star_radius.value/.5:h.kind==="blackhole"&&(c=js(t)/.42);h.K=c}return{star:t,mode:e,beats:s,lastStage:l}}function js(n){let e=n.ending.remnant_mass.value*ye.solar_mass.value;return 2*ye.gravitational_constant.value*e/ye.speed_of_light.value**2/1e3}function Pp(n,e,t){let s=n.star.stages,i=s[e].envelope||"H",a=s.slice(0,e+1).map(o=>o.fuel).filter((o,l)=>!(i!=="H"&&o==="H"&&l<e)),r=[{fuel:i,role:"envelope",outer:1,inner:Tr[1],color:i==="H"?nx:(Fu[i]||[.8,.8,.8]).map(o=>o*.55)}];return a.forEach((o,l)=>{let c=l===a.length-1,h=Tr[l+1];c&&(h*=t);let d=c?0:Tr[l+2],u=Fu[o]||[.8,.8,.8];r.push({fuel:o,role:c?"core":"shell",outer:h,inner:d,color:c?u.map(p=>Math.min(1,p*1.35)):u.map(p=>p*.75)})}),r}var ku=1e-6,Ar=class{constructor(e){this.run=e,this.beat=0,this.p=0,this.playing=!1,this.speed=1,this.held=!1,this.pauseAtEquations=!0,this.cutaway=!0,this.reduceMotion=!1,this.look={yaw:0,pitch:0,zoom:1},this.onHold=null,this.onBeatChange=null,this.onEnd=null,this.out={}}get beats(){return this.run.beats}get current(){return this.run.beats[this.beat]}goto(e,t=0){e=Math.max(0,Math.min(this.beats.length-1,e));let s=e!==this.beat;this.beat=e,this.p=Ou(t),this.held=!1,s&&(this.look.yaw=0,this.look.pitch=0,this.look.zoom=1),s&&this.onBeatChange&&this.onBeatChange(this.beat)}gotoItem(e){let t=this.beats.indexOf(e.beat);this.goto(t,e.at),this.playing=!1,this.held=!0}next(){return this.beat<this.beats.length-1?(this.goto(this.beat+1,0),!0):(this.p=1,this.playing=!1,!1)}prev(){this.goto(this.p<.05&&this.beat>0?this.beat-1:this.beat,0)}get itemIndex(){let e=this.current.items,t=-1;for(let s=0;s<e.length;s++)this.p>=e[s].at-ku&&(t=s);return t}get item(){let e=this.itemIndex;return e>=0?this.current.items[e]:null}get caption(){let e=this.current;if(e.kind==="stage")return null;let t=z.endings[e.kind].captions,s=t[0][1];for(let[i,a]of t)this.p>=i&&(s=a);return s}get captionPhase(){let e=this.current;if(e.kind==="stage")return this.p<.5?0:1;let t=z.endings[e.kind].captions,s=0;return t.forEach(([i],a)=>{this.p>=i&&(s=a)}),s}frame(e){let t=this.current;if(this.playing){let s=this.p;if(this.p+=e*this.speed/t.dur,this.pauseAtEquations){for(let i of t.items)if(s<i.at-ku&&this.p>=i.at-ku){this.p=i.at,this.playing=!1,this.held=!0,this.onHold&&this.onHold(i);break}}this.p>=1&&(this.p=1,this.beat<this.beats.length-1?(this.goto(this.beat+1,0),this.playing=!0):(this.playing=!1,this.onEnd&&this.onEnd()))}return this.pose()}pose(){let e=this.run,t=this.current,s=this.p,i=e.beats,a=i.filter(u=>u.kind==="stage"),r=e.lastStage,o=bi(e.star).value,l={kmPerUnit:t.K,starVisible:!0,starRadius:0,temp:5772,rgb:null,bright:1,cut:this.cutaway?1:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,remnantPoint:!1,earth:!1,earthRadius:ye.earth_radius.value,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,illustration:!1,earthLabel:!1,view:t.kind,layerLabels:!0},c=this.reduceMotion,h=c?s>=.06?1:0:Bt(Pt(s,.06,.32));if(t.K0!==t.K&&(l.kmPerUnit=Zl(t.K0,t.K,h),s<.5&&(l.zoom={factor:t.K0/t.K})),t.kind==="stage"){let u=t.stageIndex>0?a[t.stageIndex-1]:t,p=c?s>=.06?1:0:Bt(Pt(s,.02,.26));l.starRadius=Zl(u.radiusKm,t.radiusKm,p),l.temp=Zl(u.temp,t.temp,p);let v=t.stageIndex===0||c&&s>=.06?1:c?0:Bt(Pt(s,.08,.3));l.layers=Pp(e,t.stageIndex,v),l.notToScale=l.cut>0}else if(t.kind==="nebula"){let u=Bt(Pt(s,.12,.85));l.starRadius=Zl(r.radiusKm,o,u),l.temp=r.temp,l.whiten=Bt(Pt(s,.3,.9)),l.cut=0,l.nebula=Xl(1,1.65,Bt(Pt(s,.05,1)))*(r.radiusKm/l.kmPerUnit),l.nebulaAlpha=Bt(Pt(s,.05,.3))*(1-.35*Bt(Pt(s,.7,1))),l.illustration=!0,s>.8&&(l.starVisible=!1,l.remnant="wd",l.remnantRadius=l.starRadius,l.remnantAlpha=1)}else if(t.kind==="whitedwarf"){l.starVisible=!1,l.cut=0,l.remnant="wd",l.remnantRadius=o,l.remnantAlpha=1,l.remnantPoint=s<.3,l.nebula=1.65*(r.radiusKm/l.kmPerUnit),l.nebulaAlpha=.65*(1-Bt(Pt(s,0,.25)));let u=Bt(Pt(s,.3,.5));l.earth=u>.01,l.earthOffset=o*2.6,l.earthLabel=u>.5}else if(t.kind==="collapse"){l.starRadius=r.radiusKm,l.temp=r.temp,l.layers=Pp(e,r.stageIndex,1);let u=l.layers[l.layers.length-1];u.role="shell",u.inner=Tr[7];let p=Bt(Pt(s,.04,.3)),v=Bt(Pt(s,.5,.78));l.layers.push({fuel:"Fe",role:"iron",outer:Tr[7]*p*(1-.97*v),inner:0,color:Fu.Fe}),l.bright=1+.6*Bt(Pt(s,.85,1)),l.notToScale=l.cut>0}else if(t.kind==="supernova"){l.starRadius=r.radiusKm,l.temp=r.temp,l.starVisible=s<.05,l.cut=0,l.flash=this.reduceMotion?.3*(1-Bt(Pt(s,0,.3))):s<.02?s/.02:1-Pt(s,.02,.16);let u=Pt(s,0,1);l.sn=(.9+.75*Math.pow(u,.6))*(r.radiusKm/l.kmPerUnit),l.snAlpha=Bt(Pt(s,0,.05))*(1-.7*Bt(Pt(s,.4,1))),l.snHeat=1-Bt(Pt(s,.05,.85)),l.glow=0,l.illustration=!0}else if(t.kind==="neutronstar"||t.kind==="blackhole")l.starVisible=!1,l.cut=0,l.glow=0,l.sn=1.65*(r.radiusKm/l.kmPerUnit),l.snAlpha=.3*(1-Bt(Pt(s,0,.12))),l.snHeat=0,t.kind==="neutronstar"?(l.remnant="ns",l.remnantRadius=ye.neutron_star_radius.value,l.remnantAlpha=Bt(Pt(s,.15,.35)),l.remnantPoint=s<.3):(l.bh=s>.2,l.bhRadius=js(e.star),l.illustration=!0);else{let u=i.find(p=>["whitedwarf","neutronstar","blackhole"].includes(p.kind));l.starVisible=!1,l.cut=0,l.glow=0,l.view=u.kind,u.kind==="whitedwarf"?(l.remnant="wd",l.remnantRadius=o,l.remnantAlpha=1,l.earth=!0,l.earthOffset=o*2.6,l.earthLabel=!0):u.kind==="neutronstar"?(l.remnant="ns",l.remnantRadius=ye.neutron_star_radius.value,l.remnantAlpha=1):(l.bh=!0,l.bhRadius=js(e.star),l.illustration=!0)}l.rgb=Mi(l.temp);let d=Math.max(1,(l.starRadius||ye.solar_radius.value)/ye.solar_radius.value);return l.cellScale=22-18*Math.min(1,Math.log10(d)/3),l.whiten&&(l.rgb=l.rgb.map((u,p)=>Xl(u,sx[p],l.whiten))),this.out=l,l}};function Lp(){let n=dn[0].stages[0],e=n.radius.value*ye.solar_radius.value;return{kmPerUnit:e/1.1,starVisible:!0,starRadius:e,temp:n.surface_temperature.value,rgb:Mi(n.surface_temperature.value),bright:1,cut:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,view:"start"}}var Np={display:{q:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',wien:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',ideal_gas:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',halflife:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.8953em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5447em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.5047em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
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
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9442em;"><span></span></span></span></span></span></span></span></span>`,luminosity:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mi>L</mi><msub><mi>L</mi><mo>\u2299</mo></msub></mfrac><mo>=</mo><msup><mrow><mo fence="true">(</mo><mfrac><mi>R</mi><msub><mi>R</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo fence="true">(</mo><mfrac><mi>T</mi><msub><mi>T</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>4</mn></msup></mrow><annotation encoding="application/x-tex">\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.3591em;vertical-align:-0.4868em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">L</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.004em;vertical-align:-0.65em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0077em;">R</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:-0.0077em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0077em;">R</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.354em;"><span style="top:-3.6029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:-0.1389em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.354em;"><span style="top:-3.6029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">4</span></span></span></span></span></span></span></span></span></span></span></span>'}};var mn=(n,e=!0)=>Np[e?"display":"inline"][n];function Yl(n,e){let t=Zt[n],s=t.blank;if(!s)return null;let i=t[s.side][s.index];if(e==="elements"){let a=i.s==="n"?"free":s.hide==="A"?"neutrons":"protons",r=Mr(i),o=a==="free"?z.elements.question_free_neutron:Pe(z.elements["question_"+a],{nuclide:r});return{ask:a,nuclide:r,prompt:o,answer:a==="neutrons"?i.A-i.Z:i.Z,unit:a==="neutrons"?"neutrons":"protons",target:i}}return{ask:s.hide,prompt:z.nuclear["prompt_"+s.hide],answer:s.hide==="A"?i.A:s.hide==="Z"?i.Z:i.s,target:i}}function Dp(n){let e=z.halflife.questions.find(l=>l.id===n),t=ye[e.half_life],s=e.half_lives,i={value:+(t.value*s).toFixed(6),unit:t.unit,source:`${s} \xD7 ${e.half_life}`,status:t.status},a={half_life:t,time:Si(i),n:s},r,o;return e.ask==="fraction"?(r=[1,2,3,4].map(l=>({text:`1/${2**l} of the sample`,right:l===s})),o=`1/${2**s} of the sample`):(r=[1,2,3,8].map(l=>({text:Si({value:+(t.value*l).toFixed(6),unit:t.unit}),right:l===s})),o=Si(i)),{id:n,prompt:Pe(e.text,a),options:r,answer:o,why:Pe(e.why,{...a,answer:o})}}function Up(n){let e=z.origin_prompts.questions.find(c=>c.id===n),t=Gt[e.element],s=xi[t.Z],i=s.sources.map(c=>mt.categories[c]),a=mt._about.accept_share||0,r=c=>s.sources[0]===c||s.sources.includes(c)&&(!s.shares||(s.shares[c]||0)>=a),o=Object.entries(mt.categories).filter(([c])=>c!=="none").map(([c,h])=>({key:c,name:h,right:r(c)})),l=o.filter(c=>c.right).map(c=>c.name);return{id:n,element:t,prompt:e.text,options:o,sources:i,accepted:l,right:Pe(z.origin_prompts.right,{name:t.name.toLowerCase(),sources:i.join("; ")}),wrong:Pe(z.origin_prompts.wrong,{name:t.name.toLowerCase()})}}var Er=3,sn=(n,e,t)=>{let s=document.createElement(n);return e&&(s.className=e),t!==void 0&&(s.innerHTML=t),s},ix=(n,e)=>"p"in n&&e>0?`+${e}`:qt(e);function ax(n){return"p"in n?z.particles[n.p].symbol:n.s}function rx(n,e,t,s){let i=pa(n),a=fa(n),r=ax(n),o=n.n>1?`<span class="coef">${n.n}</span>`:"",l=t==="A"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">`:`<span aria-hidden="true">${i}</span>`,c=t==="Z"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">`:`<span aria-hidden="true">${ix(n,a)}</span>`,h=t==="symbol"?`<input class="blank sym" id="${s}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">`:`<span class="s" aria-hidden="true">${r}</span>`,d;if(t){let p=["missing nucleus"];t!=="A"&&p.push(`mass number ${i}`),t!=="Z"&&p.push(`atomic number ${a}`),t!=="symbol"&&p.push(`symbol ${r}`),d=p.join(", ")}else d=`${n.n>1?n.n+" ":""}${Mr(n,{side:e})}, mass number ${i}, atomic number ${qt(a)}`;return`<span class="term${t?" has-blank":""}">${o}<span class="nuc"${t?"":` role="img" aria-label="${se(d)}"`}>${t?`<span class="sr-only">${se(d)}:</span>`:""}<span class="az"${t?"":' aria-hidden="true"'}>${l}${c}</span>${t==="symbol"?h:`<span class="s"${t?"":' aria-hidden="true"'}>${r}</span>`}</span></span>`}function Cr(n,e,t){let s=i=>n[i].map((a,r)=>rx(a,i,e&&e.side===i&&e.index===r?e.hide:null,t)).join('<span class="op" role="img" aria-label="plus">+</span>');return`<div class="eq">${s("lhs")}<span class="op arrow" role="img" aria-label="yields">\u2192</span>${s("rhs")}</div>`}function kp(n,e,t){let s=(i,a)=>{let r=d=>{let u=0,p=!0;return{text:n[d].map((_,f)=>{let m=e&&e.side===d&&e.index===f&&e.hide===i,T=i==="A"?pa(_):fa(_);if(m){if(t===null)return p=!1,_.n>1?`${_.n} \xD7 ?`:"?";T=t}u+=T*_.n;let E=T<0?`(${qt(T)})`:i==="Z"&&"p"in _&&T>0?`(+${T})`:String(T);return _.n>1?`${_.n} \xD7 ${E}`:E}).join(" + "),total:p?u:null}},o=r("lhs"),l=r("rhs"),h=o.total!==null&&l.total!==null?o.total===l.total?`<span class="ok"><span class="sr-only">;</span> ${z.nuclear.balanced}</span>`:`<span class="no"><span class="sr-only">;</span> ${z.nuclear.not_balanced}</span>`:"";return`<div class="sumrow"><span class="lbl">${a}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${o.text} = ${o.total===null?"?":qt(o.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${l.text} = ${l.total===null?"?":qt(l.total)}</span>${h}<span class="sr-only">.</span></div>`};return s("A",z.nuclear.check_A)+s("Z",z.nuclear.check_Z)}var Fp=(n,e)=>n[e.side][e.index];function Op(n){let e=n.lhs.reduce((c,h)=>c+Du(h),0),t=n.rhs.reduce((c,h)=>c+Du(h),0),s=e-t,i=s*ye.u_to_MeV.value,a=i*ye.MeV_to_J.value*ye.avogadro.value/1e3,r={value:n.q_MeV,unit:"MeV",source:n.q_note,status:n.q_status},o={value:n.q_kJ_per_mol,unit:"kJ/mol",source:n.q_note,status:n.q_status},l=c=>c.filter(h=>!("p"in h)).map(h=>`${h.n>1?h.n+" \xD7 ":""}${ox(h)} u`).join(" + ");return`<div class="energy">
    <div class="card-label">${z.equation_energy.title}: ${dt(r,{sig:4})} = ${dt(o,{sig:4})}</div>
    <div class="formula">${mn("q",!1)}</div>
    <p class="live">${z.equation_energy.mass_line}: (${l(n.lhs)}) \u2212 (${l(n.rhs)}) = ${Fe(s,6)} u<br>
    Q = ${Fe(s,6)} u \xD7 ${Fe(ye.u_to_MeV.value,9)} MeV/u = ${Fe(i,4)} MeV</p>
    <div class="formula">${mn("molar",!1)}</div>
    <p class="live">${Fe(i,4)} MeV \xD7 ${It(ye.MeV_to_J.value,4)} J/MeV \xD7 ${It(ye.avogadro.value,4)} /mol \xF7 1000 J/kJ = ${It(a,4)} kJ/mol</p>
    <p class="note">${i<0?z.equation_energy.absorb+" "+z.cards.endothermic:z.equation_energy.release} ${se(n.q_note)}</p>
  </div>`}function ox(n){return br[n.s==="n"?"n":`${n.s}-${n.A}`].mass_u}function Bp(n,e,t,s){let i=Zt[n.id],a=sn("div","item-body"),r=i.note?`<p class="note">${se(i.note)}</p>`:"";return i.blank?e==="elements"?cx(i,a,t,s,r):lx(i,a,t,s,r,e):(a.innerHTML=`${e==="elements"?`<p class="words">${ws(wr(i.lhs,"lhs"))} make ${wr(i.rhs,"rhs")}.</p>`:""}${Cr(i,null)}<div class="check">${kp(i,null,null)}</div><p class="note">${z.cards.net}</p>${r}${e==="genchem"?Op(i):""}`,t.done||(t.done=!0,s(t)),a)}function zu(){let n=sn("p","feedback");return n.setAttribute("aria-live","polite"),n}function Jl(n){return n.done?"":n.tries?Pe(z.tries.tries_left,{n:n.tries}):""}function lx(n,e,t,s,i,a){let r=n.blank,o=Fp(n,r),l=`blank-${n.id}`,c=r.hide==="A"?o.A:r.hide==="Z"?o.Z:o.s;e.innerHTML=`<p class="prompt" id="${l}-prompt">${z.nuclear["prompt_"+r.hide]}</p>${Cr(n,r,l)}`;let h=sn("div","check");h.setAttribute("aria-live","off");let d=sn("div","answer-row"),u=sn("button","btn primary","Check");u.type="button",d.appendChild(u);let p=sn("span","tries muted small");d.appendChild(p);let v=zu();e.append(d,h,v);let _=sn("div","worked");e.appendChild(_),i&&e.insertAdjacentHTML("beforeend",i);let f=sn("div");e.appendChild(f);let m=e.querySelector("input");m.setAttribute("aria-describedby",`${l}-prompt`);let T=()=>{let w=m.value.trim().replace("\u2212","-");return/^[+-]?\d+$/.test(w)?parseInt(w,10):null},E=()=>{let w=r.hide==="symbol"?null:T();h.innerHTML=kp(n,r,w)},x=()=>{let w=n[r.side],g=I=>w.reduce((R,P,V)=>R+(V===r.index?0:(I==="A"?pa(P):fa(P))*P.n),0),A=Nu(r.side==="rhs"?n.lhs:n.rhs);return r.hide==="A"?Pe(z.nuclear.worked_A,{left:A.a,others:g("A"),answer:o.A}):r.hide==="Z"?Pe(z.nuclear.worked_Z,{left:qt(A.z),others:qt(g("Z")),answer:o.Z}):Pe(z.nuclear.worked_symbol,{answer_z:o.Z,name:Dn(o.s),answer:o.s})},b=w=>{t.done=!0,t.revealed=w,m.value=String(c),m.readOnly=!0,u.disabled=!0,E(),_.innerHTML=`<p class="live">${x()}</p>`,v.innerHTML=w?`<b class="no">${z.tries.revealed}</b>`:`<b class="ok">${z.tries.right}</b>`,a==="genchem"&&(f.innerHTML=Op(n)),p.textContent="",s(t)},S=()=>{if(t.done)return;let w;if(r.hide==="symbol"){let g=m.value.trim();if(!g){v.textContent=z.tries.empty;return}if(w=g.charAt(0).toUpperCase()+g.slice(1).toLowerCase(),w===c)return b(!1);t.tries++;let A=Gt[w];v.textContent=(A?Pe(z.nuclear.wrong_symbol,{guess:w,name:A.name,z:A.Z,needed:o.Z}):Pe(z.nuclear.unknown_symbol,{guess:g}))+" "+z.tries.try_again}else{if(w=T(),m.value.trim()===""){v.textContent=z.tries.empty;return}if(w===null){v.textContent=z.tries.whole_number;return}if(w===c)return b(!1);t.tries++;let g=r.hide,A=Nu(r.side==="rhs"?n.lhs:n.rhs),I=n[r.side].reduce((P,V,L)=>P+(L===r.index?w*V.n:(g==="A"?pa(V):fa(V))*V.n),0),R={guess:qt(w),left:qt(g==="A"?A.a:A.z),right:qt(I)};r.side==="lhs"&&([R.left,R.right]=[R.right,R.left]),v.textContent=Pe(z.nuclear["wrong_"+g],R)+" "+z.tries.try_again}if(t.tries>=Er)return b(!0);p.textContent=Jl(t),s(t),m.select()};return u.addEventListener("click",S),m.addEventListener("keydown",w=>{w.key==="Enter"&&(w.preventDefault(),S())}),m.addEventListener("input",E),E(),p.textContent=Jl(t),t.done&&b(t.revealed),e}function cx(n,e,t,s,i){let a=n.blank,r=Fp(n,a),o=R=>R.filter(P=>"s"in P),l=R=>o(R).map(P=>({n:P.n,z:P.Z,nn:P.A-P.Z})),c=(R,P)=>{let V=R.map(O=>O.n>1?`${O.n} \xD7 ${O[P]}`:`${O[P]}`),L=R.reduce((O,j)=>O+j.n*j[P],0);return`${V.join(" + ")} = ${L}`},h=l(n.lhs),{ask:d,nuclide:u,answer:p,prompt:v}=Yl(n.id,"elements"),_=`count-${n.id}`;e.innerHTML=`<p class="words">${ws(wr(n.lhs,"lhs"))} make ${wr(n.rhs,"rhs")}.</p>
    <div class="counts"><div class="count-head">${z.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(h,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(h,"nn")} neutrons</span></div></div>
    <p class="prompt"><label for="${_}">${v}</label></p>`;let f=sn("div","answer-row");f.innerHTML=`<input class="blank num wide" id="${_}" inputmode="numeric" autocomplete="off"><span class="unit">${d==="neutrons"?"neutrons":"protons"}</span>`;let m=sn("button","btn primary","Check");m.type="button",f.appendChild(m);let T=sn("span","tries muted small");f.appendChild(T);let E=zu(),x=sn("div","worked");e.append(f,E,x),i&&e.insertAdjacentHTML("beforeend",i);let b=f.querySelector("input"),S=()=>{let R=[];for(let P of n.rhs)P.p==="positron"&&R.push(z.conversions.positron);for(let P of n.rhs)P.p==="electron"&&R.push(z.conversions.electron_emitted);for(let P of n.lhs)P.p==="electron"&&R.push(z.conversions.electron_captured);return[...new Set(R)].join(" ")},w=()=>{if(d==="free")return z.elements.worked_free_neutron;if(d==="neutrons")return Pe(z.elements.worked_neutrons,{nuclide:ws(u),a:r.A,z:r.Z,answer:p});let R=h.reduce((V,L)=>V+L.n*L.z,0),P=n.rhs.reduce((V,L,O)=>V+(O===a.index||!("s"in L)?0:L.n*L.Z),0);return Pe(z.elements.worked_protons,{left:R,others:P,conversion:S(),answer:p,name:Dn(r.s)})},g=()=>{let R=l(n.rhs);return`<div class="counts"><div class="count-head">${z.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(R,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(R,"nn")} neutrons</span></div></div>${Cr(n,null)}`},A=R=>{t.done=!0,t.revealed=R,b.value=String(p),b.readOnly=!0,m.disabled=!0;let P=d==="free"?z.elements.right_free_neutron:d==="neutrons"?Pe(z.elements.right_neutrons,{a:r.A,z:r.Z,answer:p}):Pe(z.elements.right_protons,{answer:p,name:Dn(r.s)});E.innerHTML=R?`<b class="no">${z.tries.revealed}</b>`:`<b class="ok">${P}</b>`,x.innerHTML=`${R?`<p class="live">${w()}</p>`:""}${g()}`,T.textContent="",s(t)},I=()=>{if(t.done)return;let R=b.value.trim();if(!R){E.textContent=z.tries.empty;return}if(!/^\d+$/.test(R)){E.textContent=z.tries.whole_number;return}if(parseInt(R,10)===p)return A(!1);t.tries++;let V=d==="neutrons"?z.elements.hint_neutrons:Pe(z.elements.hint_protons,{conversion:S()});if(E.textContent=`${z.tries.try_again} ${d==="free"?"":V}`.trim(),t.tries>=Er)return A(!0);T.textContent=Jl(t),s(t),b.select()};return m.addEventListener("click",I),b.addEventListener("keydown",R=>{R.key==="Enter"&&(R.preventDefault(),I())}),T.textContent=Jl(t),t.done&&A(t.revealed),e}function Vu({prompt:n,options:e,why:t,wrong:s},i,a){let r=sn("div","item-body"),o=`q-${Math.random().toString(36).slice(2,8)}`;r.innerHTML=`<p class="prompt" id="${o}">${n}</p>`;let l=sn("div","options");l.setAttribute("role","group"),l.setAttribute("aria-labelledby",o);let c=zu(),h=sn("p","tries muted small");i.order=i.order||e.map((p,v)=>v).sort(()=>Math.random()-.5);let d=i.order.map(p=>{let v=e[p],_=sn("button","opt",v.html);return _.type="button",_.setAttribute("aria-pressed","false"),_._right=!!v.right,_.addEventListener("click",()=>{if(!i.done){if(v.right)return u(!1,_);if(i.tries++,_.disabled=!0,_.dataset.state="wrong",_.setAttribute("aria-pressed","true"),i.wrongs=[...i.wrongs||[],p],c.innerHTML=`<b class="no">${typeof s=="function"?s(v):s}</b> ${z.tries.try_again}`,i.tries>=Er)return u(!0);h.textContent=Pe(z.tries.tries_left,{n:i.tries}),a(i)}}),l.appendChild(_),{btn:_,o:v,i:p}});function u(p,v){i.done=!0,i.revealed=p;for(let _ of d)_.btn.disabled=!0,_.o.right&&(_.btn.dataset.state="right",_.btn.setAttribute("aria-pressed",v?"true":"false"));c.innerHTML=`${p?`<b class="no">${z.tries.revealed}</b>`:`<b class="ok">${z.tries.right}</b>`} ${t}`,h.textContent="",a(i)}if(r.append(l,c,h),i.wrongs)for(let p of d)i.wrongs.includes(p.i)&&(p.btn.disabled=!0,p.btn.dataset.state="wrong");return i.done?u(i.revealed,null):i.tries&&(h.textContent=Pe(z.tries.tries_left,{n:i.tries})),r}var ux=n=>n.sources.filter((e,t)=>t===0||!n.shares||(n.shares[e]||0)>=(mt._about.letter_share||0)),ga={bigbang:{letter:"B",color:"#74a3e8",pattern:"none"},cosmicray:{letter:"R",color:"#c9a227",pattern:"dots"},lowmass:{letter:"L",color:"#e48d55",pattern:"diag"},massive:{letter:"M",color:"#e8879d",pattern:"cross"},whitedwarf:{letter:"W",color:"#8fc9e8",pattern:"vert"},merger:{letter:"N",color:"#b19ae6",pattern:"rdiag"},none:{letter:"X",color:"#9ea7ae",pattern:"horiz"}};function zp(n){return n===1?[1,1]:n===2?[1,18]:n<=10?[2,n<=4?n-2:n+8]:n<=18?[3,n<=12?n-10:n]:n<=36?[4,n-18]:n<=54?[5,n-36]:n<=86?n>=57&&n<=71?[9,n-54]:[6,n<57?n-54:n-68]:n>=89&&n<=103?[10,n-86]:[7,n<89?n-86:n-100]}function Vp(n,{onSelect:e}={}){let t=os.has(mt._about.status);n.innerHTML=`
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${t?`<span class="badge draft" id="pt-draft" title="${se(mt._about.source)}">Draft data</span>`:""}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star \xB7 <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;let s=n.querySelector("#pt-grid"),i=n.querySelector("#pt-card"),a=n.querySelector("#pt-legend"),r=n.querySelector("#pt-origin"),o=new Map;for(let b of _i){let[S,w]=zp(b.Z),g=document.createElement("button");g.type="button",g.className="pt-el",g.dataset.z=b.Z,g.style.gridRow=String(S),g.style.gridColumn=String(w);let A=xi[b.Z].sources[0];g.dataset.origin=A,g.innerHTML=`<span class="z">${b.Z}</span><span class="sym">${b.symbol}</span><span class="code" aria-hidden="true">${ux(xi[b.Z]).map(I=>ga[I].letter).join("")}</span>`,g.tabIndex=b.Z===1?0:-1,g.addEventListener("click",()=>x(b.Z,!0)),s.appendChild(g),o.set(b.Z,g)}for(let[b,S]of[[6,"57\u201371"],[7,"89\u2013103"]]){let w=document.createElement("span");w.className="pt-gap",w.style.gridRow=String(b),w.style.gridColumn="3",w.textContent=S,w.setAttribute("aria-hidden","true"),s.appendChild(w)}a.innerHTML=Object.entries(mt.categories).map(([b,S])=>`<span class="lg"><i class="sw" data-origin="${b}" aria-hidden="true"></i><b>${ga[b].letter}</b> ${se(S)}</span>`).join("")+`<span class="muted small">Letters in a cell: each source with at least ${Math.round((mt._about.letter_share||0)*100)}% of the element, largest first. Fill: main source.${mt._about.status==="sourced"?" Shares measured from the chart; see About.":""}${t?" Draft data: written from memory of the published chart, not yet checked.":""}</span>`;let l=new Map(_i.map(b=>[b.Z,zp(b.Z)]));function c(b,S,w,g){let A=null,I=1e9;for(let[R,[P,V]]of l){if(w&&Math.sign(P-b)!==w||g&&(P!==b||Math.sign(V-S)!==g))continue;let L=w?Math.abs(P-b)*100+Math.abs(V-S):Math.abs(V-S);L<I&&(I=L,A=R)}return A}s.addEventListener("keydown",b=>{let S=Number(b.target.dataset&&b.target.dataset.z);if(!S)return;let[w,g]=l.get(S),A=null;b.key==="ArrowRight"?A=c(w,g,0,1)||(S<118?S+1:null):b.key==="ArrowLeft"?A=c(w,g,0,-1)||(S>1?S-1:null):b.key==="ArrowDown"?A=c(w,g,1,0):b.key==="ArrowUp"?A=c(w,g,-1,0):b.key==="Home"?A=1:b.key==="End"&&(A=118),A&&(b.preventDefault(),h(A))});function h(b){for(let w of o.values())w.tabIndex=-1;let S=o.get(b);S.tabIndex=0,S.focus()}let d=new Map,u=new Set,p=new Set,v=!1,_=null;r.addEventListener("click",()=>f(!v));function f(b){v=b,r.setAttribute("aria-pressed",String(b)),n.classList.toggle("by-origin",b),a.hidden=!b}function m(b){let S=d.get(b.symbol),w=xi[b.Z].sources.map(A=>mt.categories[A]).join("; "),g=S?Pe(z.periodic.made_at,{stage:S}):u.has(b.symbol)?z.periodic.released_at_end:z.periodic.not_made;return`${b.name}, ${b.symbol}, atomic number ${b.Z}. ${g} Origin: ${w}.`}function T(){for(let b of _i){let S=o.get(b.Z);S.classList.toggle("made",d.has(b.symbol)),S.classList.toggle("released",!d.has(b.symbol)&&u.has(b.symbol)),S.setAttribute("aria-label",m(b))}_&&E(_)}function E(b){let S=_i[b-1],w=xi[b],g=d.get(S.symbol),A=g?Pe(z.periodic.made_at,{stage:g}):u.has(S.symbol)?z.periodic.released_at_end:z.periodic.not_made,I=t&&Ks()?` <span class="rv">${se(mt._about.status)}: ${se(mt._about.source)}</span>`:"";i.innerHTML=`<div class="pt-card-in">
      <div class="big-sym"><span class="z">${S.Z}</span>${S.symbol}</div>
      <div><h3>${se(S.name)}</h3>
      <p>Atomic number ${S.Z}: ${S.Z} ${S.Z===1?"proton":"protons"} in each nucleus.</p>
      <p>${A}${p.has(S.symbol)?" "+z.periodic.fuel_note:""}</p>
      <p>Cosmic origin, main source first${t?' <span class="badge draft">Draft data</span>':""}:</p>
      <ul class="origin-list">${w.sources.map(R=>`<li><i class="sw" data-origin="${R}" aria-hidden="true"></i><b>${ga[R].letter}</b> ${se(mt.categories[R])}${w.sources.length>1&&w.shares?` <span class="muted">(${Cp(w.shares[R])})</span>`:""}</li>`).join("")}</ul>${w.note?`<p class="small muted">${se(w.note)}</p>`:""}${I}</div></div>`}function x(b,S){_=b;for(let w of o.values())w.classList.toggle("selected",Number(w.dataset.z)===b);E(b),e&&e(b,S)}return{set(b,S,w){d=b,u=S,p=w||new Set,T()},select:x,setOrigin:f,get originOn(){return v},bySymbol:b=>Gt[b]}}var Hp="http://www.w3.org/2000/svg",Xt=(n,e={},t)=>{let s=document.createElementNS(Hp,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},ls=(n,e,t,s,i={})=>{let a=Xt("text",{x:e,y:t,...i},n);return a.textContent=s,a},bt={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",curve:"#E3A535",curve2:"#6FA8E8",surface:"#12161A",neg:"#E0816A"};function hx(n){let e=Math.LN2/ye.ni56_half_life.value,t=Math.LN2/ye.co56_half_life.value,s=Zt.d1.q_MeV,i=Zt.d2.q_MeV,a=Math.exp(-e*n),r=e/(t-e)*(Math.exp(-e*n)-Math.exp(-t*n));return(e*a*s+t*r*i)/(e*s)}function Hu(n){let l=Pe(z.lightcurve.description,{days:"400 days"}),c=Xt("svg",{viewBox:"0 0 380 210",role:"img","aria-label":l},n),h=-3,d=0,u=f=>52+f/400*314,p=f=>14+(d-Math.log10(Math.max(f,1e-6)))/(d-h)*156;for(let f=h;f<=d;f++)Xt("line",{x1:52,x2:366,y1:p(10**f),y2:p(10**f),stroke:bt.grid},c),ls(c,46,p(10**f)+4,f===0?"1":`10${ql(f)}`,{"text-anchor":"end","font-size":12,fill:bt.axis});for(let f=0;f<=400;f+=100)Xt("line",{x1:u(f),x2:u(f),y1:p(10**h),y2:p(10**h)+4,stroke:bt.axis},c),ls(c,u(f),188,`${f}`,{"text-anchor":"middle","font-size":12,fill:bt.axis});ls(c,418/2,204,z.lightcurve.x,{"text-anchor":"middle","font-size":12,fill:bt.ink2});let v="";for(let f=0;f<=200;f++){let m=f/200*400;v+=`${f?"L":"M"}${u(m).toFixed(1)} ${p(hx(m)).toFixed(1)}`}Xt("path",{d:v,fill:"none",stroke:bt.curve,"stroke-width":2.2},c);for(let[f,m]of[["ni56_half_life","Ni-56"],["co56_half_life","Co-56"]]){let T=ye[f].value,E=u(T);Xt("line",{x1:E,x2:E,y1:14,y2:p(10**h),stroke:bt.curve2,"stroke-dasharray":"3 3"},c),ls(c,E+4,26+(m==="Co-56"?14:0),`${m} half-life, ${Fe(T)} ${ye[f].unit}`,{"font-size":11,fill:bt.curve2})}let _=document.createElement("p");return _.className="muted small",_.textContent=`${z.lightcurve.y}. ${l}`,n.appendChild(_),c}function Gu(n){let e={w:372,h:200,l:36,r:14,t:16,b:40,xMax:200},t=Math.log10(e.xMax),s=f=>f<=1?0:Math.sqrt(1-1/f),i=f=>e.l+Math.log10(Math.max(1,Math.min(e.xMax,f)))/t*(e.w-e.l-e.r),a=f=>e.t+(1-f)*(e.h-e.t-e.b),r=f=>Math.pow(10,Math.min(1,Math.max(0,(f-e.l)/(e.w-e.l-e.r)))*t),o=Xt("svg",{viewBox:`0 0 ${e.w} ${e.h}`,role:"slider",tabindex:"0","aria-label":`${z.clockplot.description} Use the left and right arrow keys to read values.`,"aria-valuemin":1,"aria-valuemax":e.xMax,"aria-orientation":"horizontal"},n);for(let f of[0,.5,1])Xt("line",{x1:e.l,x2:e.w-e.r,y1:a(f),y2:a(f),stroke:bt.grid},o),ls(o,e.l-8,a(f)+4,f===.5?"0.5":String(f),{"text-anchor":"end","font-size":12,fill:bt.axis});for(let f of[1,2,5,10,20,50,100,200])Xt("line",{x1:i(f),x2:i(f),y1:a(0),y2:a(0)+4,stroke:bt.axis},o),ls(o,i(f),e.h-e.b+18,String(f),{"text-anchor":"middle","font-size":12,fill:bt.axis});ls(o,(e.l+e.w-e.r)/2,e.h-6,z.clockplot.x,{"text-anchor":"middle","font-size":12,fill:bt.ink2});let l="";for(let f=0;f<=140;f++){let m=f/140,T=Math.pow(10,t*m*m);l+=`${f?"L":"M"}${i(T).toFixed(2)} ${a(s(T)).toFixed(2)}`}Xt("path",{d:l,fill:"none",stroke:bt.curve,"stroke-width":2,"stroke-linejoin":"round"},o);let c=Xt("g",{visibility:"hidden"},o),h=Xt("line",{y1:e.t,y2:a(0),stroke:"#5B6672"},c),d=Xt("circle",{r:4,fill:bt.ink,stroke:bt.surface,"stroke-width":2},c),u=document.createElement("p");u.className="live",u.textContent=`${z.clockplot.y}: move over the plot, or focus it and use the arrow keys.`,n.appendChild(u);let p=10;function v(f){p=Math.min(e.xMax,Math.max(1,f));let m=s(p),T=i(p);c.setAttribute("visibility","visible"),h.setAttribute("x1",T),h.setAttribute("x2",T),d.setAttribute("cx",T),d.setAttribute("cy",a(m)),u.textContent=`At ${Fe(p,3)} horizon radii: a clock runs at ${m.toFixed(3)} seconds per second of a distant clock (\u221A(1 \u2212 1/${Fe(p,3)}) = ${m.toFixed(3)}).`,o.setAttribute("aria-valuenow",Fe(p,3)),o.setAttribute("aria-valuetext",`${Fe(p,3)} horizon radii: a clock runs at ${m.toFixed(3)} seconds per second of a distant clock`)}let _=f=>{let m=o.getBoundingClientRect();return r((f.clientX-m.left)/m.width*e.w)};return o.addEventListener("pointermove",f=>v(_(f))),o.addEventListener("focus",()=>v(p)),o.addEventListener("keydown",f=>{let m=f.shiftKey?.1:.02;f.key==="ArrowLeft"&&(v(Math.pow(10,Math.log10(p)-m)),f.preventDefault()),f.key==="ArrowRight"&&(v(Math.pow(10,Math.log10(p)+m)),f.preventDefault())}),o}function Gp(n,e){let t=[];for(let x of e.stages)for(let b of x.reactions)Zt[b].kind!=="net"&&t.push({st:x,r:Zt[b]});let s=380,i=220,a=44,r=8,o=12,l=46,c=Math.max(...t.map(x=>x.r.q_MeV)),h=Math.min(0,...t.map(x=>x.r.q_MeV)),d=Math.ceil(c/2)*2,u=Math.floor(h/2)*2,p=x=>o+(d-x)/(d-u)*(i-o-l),v=(s-a-r)/t.length,_=t.filter(x=>x.r.q_MeV<0).map(x=>x.r.id).join(", "),f=`Bar chart of ${t.length} reaction energies in MeV, by stage. Most are positive (energy released); ${_?`these absorb energy: ${_}`:"none absorb energy"}.`,m=Xt("svg",{viewBox:`0 0 ${s} ${i}`,role:"img","aria-label":f},n);for(let x=u;x<=d;x+=2)Xt("line",{x1:a,x2:s-r,y1:p(x),y2:p(x),stroke:x===0?bt.axis:bt.grid},m),ls(m,a-6,p(x)+4,`${qt(x)}`,{"text-anchor":"end","font-size":11,fill:bt.axis});ls(m,10,o+(i-o-l)/2,"MeV",{"font-size":11,fill:bt.ink2,transform:`rotate(-90 10 ${o+(i-o-l)/2})`,"text-anchor":"middle"});let T=null;t.forEach((x,b)=>{let S=x.r.q_MeV,w=a+b*v;Xt("rect",{x:w+1,width:Math.max(1,v-2),y:Math.min(p(S),p(0)),height:Math.abs(p(S)-p(0)),fill:S<0?bt.neg:bt.curve},m).appendChild(Object.assign(document.createElementNS(Hp,"title"),{textContent:`${x.r.id}: ${Fe(S,4)} MeV`})),x.st!==T&&(T=x.st,Xt("line",{x1:w,x2:w,y1:p(u),y2:i-l+6,stroke:bt.grid},m),ls(m,w+2,i-l+18,z.stages[x.st.id].short,{"font-size":10.5,fill:bt.ink2}))});let E=document.createElement("p");return E.className="muted small",E.textContent=f,n.appendChild(E),m}var cs=n=>document.getElementById(n),dx=n=>n.map(e=>Dn(e)),Wp=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`;function $p(n,e){let t=new Map;n.beats.forEach((a,r)=>{if(!(a.kind!=="stage"||r>e))for(let o of a.stage.products)t.has(o)||t.set(o,z.stages[a.stage.id].name.toLowerCase())});let s=n.beats.findIndex(a=>a.kind==="nebula"||a.kind==="supernova"),i=new Set;if(e>=s)for(let a of mt.elements)a.sources.includes(n.star.origin_category)&&!t.has(a.symbol)&&i.add(a.symbol);return{made:t,released:i,fuel:new Set([n.star.stages[0].fuel])}}function qp({mode:n,onGoto:e,onChange:t,reachedEnd:s=()=>!1}){let i=document.querySelector(".panel"),a=["star","eq","table","hr"].concat(n==="genchem"?["energy","light"]:[]);for(let N of["energy","light"]){let F=cs("tab-"+N);F&&(F.hidden=!a.includes(N))}let r="star",o=!1;function l(N,F=!1){r=N;for(let q of a){let $=q===N,ie=cs("tab-"+q);ie.setAttribute("aria-selected",$?"true":"false"),ie.tabIndex=$?0:-1,cs("panel-"+q).hidden=!$,$&&F&&ie.focus()}}a.forEach((N,F)=>{let q=cs("tab-"+N);q.addEventListener("click",()=>{o=!0,l(N)}),q.addEventListener("keydown",$=>{$.key==="ArrowRight"&&(o=!0,l(a[(F+1)%a.length],!0),$.preventDefault()),$.key==="ArrowLeft"&&(o=!0,l(a[(F+a.length-1)%a.length],!0),$.preventDefault())})}),l("star");let c=Vp(cs("panel-table")),h=null,d=null,u=null,p=-1,v=null,_=()=>h.state,f=N=>{let F=h.state.get(N.key);return F||(F={tries:0,done:!1,revealed:!1},h.state.set(N.key,F)),F},m=cs("eq-now"),T=cs("eq-list");function E(N){let F=N.beat,q=F.items.indexOf(N)+1,$=F.items.length,ie=`${F.name} \xB7 ${q} of ${$}`;return N.kind==="reaction"?{where:ie,title:Zt[N.id].label}:N.kind==="card"?{where:ie,title:N.id==="summary"?z.endings.summary.name:z.cards[N.id].title}:N.kind==="halflife"?{where:ie,title:"Half-life"}:{where:ie,title:"Where it came from"}}function x(N,F){u=N;let q=f(N),$=document.createElement("div");$.className="card"+(F?" focus":""),$.dataset.key=N.key;let{where:ie,title:le}=E(N);$.innerHTML=`<div class="card-where muted small">${se(ie)}</div><h3 class="card-label">${se(le)}</h3>`;let xe=document.createElement("div");xe.className="after-actions";let we=()=>{if(xe.replaceChildren(),!N.needs||!q.done||!s()||N.beat===h.beats[h.beats.length-1])return;let ne=w().filter(pe=>pe.needs&&pe!==N&&!(h.state.get(pe.key)||{}).done),Me=ne[0]||h.beats[h.beats.length-1].items[0],ze=document.createElement("button");ze.type="button",ze.className="btn small-btn",ze.textContent=ne.length?`Next open item (${ne.length} left): ${E(Me).where}: ${E(Me).title}`:"All done: back to the summary",ze.addEventListener("click",()=>{e&&e(Me)}),xe.appendChild(ze)},Be=()=>{S(),we(),t&&t(N,q)},Y;N.kind==="reaction"?Y=Bp(N,n,q,Be):N.kind==="card"?Y=g(N,q,Be):N.kind==="halflife"?Y=I(N,q,Be):Y=R(N,q,Be),$.appendChild(Y),$.appendChild(xe),we(),m.replaceChildren($),S()}function b(N){if(!N){u&&u.beat!==d.current&&(u=null,m.innerHTML=`<p class="muted">${se(z.cards.no_item)}</p>`);return}if(N===u){let q=m.firstElementChild;q&&q.classList.toggle("focus",!0);return}let F=m.firstElementChild;if(F&&u&&F.contains(document.activeElement)&&!f(u).done){v=N;return}v=null,x(N,!0),o||l("eq")}document.addEventListener("focusout",()=>setTimeout(()=>{if(v&&!m.contains(document.activeElement)){let N=v;v=null,x(N,N===d.item)}},0));function S(){if(!h)return;let N=[];for(let F of h.beats){if(!F.items.length)continue;let q=F.items.map($=>{let ie=h.state.get($.key),le=ie&&ie.done,xe=$.needs?le?ie.revealed?"shown":"done":"to do":le?"read":"not yet",{title:we}=E($);return`<li><button type="button" class="itembtn${$===u?" current":""}" data-key="${$.key}"><span class="st st-${xe.replace(" ","")}">${xe}<span class="sr-only">:</span></span>${se(we)}</button></li>`}).join("");N.push(`<li class="grp"><span class="grp-name">${se(F.name)}</span><ul>${q}</ul></li>`)}T.innerHTML=`<ul class="itemlist">${N.join("")}</ul>`}T.addEventListener("click",N=>{let F=N.target.closest(".itembtn");if(!F)return;let q=w().find($=>$.key===F.dataset.key);q&&e&&e(q)});let w=()=>h.beats.flatMap(N=>N.items);function g(N,F,q){let $=document.createElement("div");$.className="item-body";let ie=z.cards[N.id],le=h.star;if(N.id==="summary")$.innerHTML=P(),V($);else{if($.innerHTML=`<p>${Pe(ie.text,{},{html:!0})}</p>`,N.id==="pressure"&&$.insertAdjacentHTML("beforeend",`<div class="formula">${mn("ideal_gas")}</div><p class="note">${Pe(ie.after,{},{html:!0})}</p>`),N.id==="pauli"&&$.insertAdjacentHTML("beforeend",`<p class="note">${Pe(ie.after,{},{html:!0})}</p><p class="live">Limit: ${dt(ye.chandrasekhar_limit)}. This white dwarf: ${dt(le.ending.remnant_mass)}.</p>`),N.id==="iron_limit"&&n==="genchem"){let xe=document.createElement("div");xe.className="chart",xe.innerHTML=`<h4 class="card-label">${se(z.cards.iron_chart.title)}</h4><p class="note">${se(z.cards.iron_chart.text)}</p>`,Gp(xe,le),$.appendChild(xe)}if(N.id==="lightcurve"){let xe=document.createElement("div");xe.className="chart",Hu(xe),$.appendChild(xe)}if(N.id==="horizon"&&$.insertAdjacentHTML("beforeend",A()),N.id==="neutronstar"&&$.insertAdjacentHTML("beforeend",`<p class="live">Mass: ${dt(le.ending.remnant_mass)}. Radius: about ${dt(ye.neutron_star_radius)}.</p>`),N.id==="clock"){$.insertAdjacentHTML("beforeend",`<div class="formula">${mn("clock")}</div>`);let xe=document.createElement("div");xe.className="chart plot",Gu(xe),$.appendChild(xe)}}return(!F.done||N.id==="summary")&&(F.done=!0,setTimeout(q,0)),$}function A(){let N=h.star,F=N.ending.remnant_mass,q=js(N),$=ye.gravitational_constant,ie=ye.speed_of_light,le=ye.solar_mass;return`<div class="formula">${mn("horizon")}</div>
      <p class="live">M = ${dt(F)} \xD7 ${It(le.value,6)} kg = ${It(F.value*le.value,4)} kg<br>
      r<sub>s</sub> = 2 \xD7 ${It($.value,5)} m<sup>3</sup> kg<sup>\u22121</sup> s<sup>\u22122</sup> \xD7 ${It(F.value*le.value,4)} kg \xF7 (${Fe(ie.value,9)} m/s)<sup>2</sup> = ${Fe(q*1e3,4)} m = ${Fe(q,3)} km</p>
      <p class="note">Check: ${dt(ye.horizon_radius_per_solar_mass)} \xD7 ${Fe(F.value)} = ${Fe(ye.horizon_radius_per_solar_mass.value*F.value,3)} km.</p>`}function I(N,F,q){let $=Dp(N.id),ie=$.options.map(xe=>({html:se(xe.text),right:xe.right})),le=Vu({prompt:se($.prompt),options:ie,why:$.why,wrong:"Not quite."},F,q);return le.insertAdjacentHTML("afterbegin",`<div class="formula">${mn("halflife")}</div>`),le}function R(N,F,q){let $=Up(N.id),ie=$.options.map(we=>({html:`<i class="sw" data-origin="${we.key}" aria-hidden="true"></i><b>${ga[we.key].letter}</b> ${se(we.name)}`,right:we.right})),le=os.has(mt._about.status)?' <span class="badge draft">Draft data</span>':"";return Vu({prompt:se($.prompt)+le,options:ie,why:$.right,wrong:$.wrong},F,q)}function P(){let{made:N,released:F}=$p(h,h.beats.length),q=[...N.keys()],$=[...F],ie=new Map;for(let Y of mt.elements){if(N.has(Y.symbol)||F.has(Y.symbol)||Y.sources.length===1&&Y.sources[0]==="none")continue;let ne=Y.sources[0];ie.has(ne)||ie.set(ne,[]),ie.get(ne).push(Y.symbol)}let le=Y=>`<span class="chip-el" title="${se(Gt[Y].name)}">${Y}</span>`,xe=os.has(mt._about.status)?' <span class="badge draft">Draft data</span>':"",we=w().filter(Y=>Y.needs&&!(h.state.get(Y.key)||{}).done),Be=we.length?`<div class="open"><p><b>${we.length} ${we.length===1?"item is":"items are"} still open.</b> Finish ${we.length===1?"it":"them"} to complete this star:</p><ul>${we.slice(0,5).map(Y=>`<li><button type="button" class="btn small-btn" data-goto="${Y.key}">${se(E(Y).where)}: ${se(E(Y).title)}</button></li>`).join("")}</ul>${we.length>5?`<p class="small muted">and ${we.length-5} more, listed under \u201CEverything in this run\u201D.</p>`:""}</div>`:"";return`<p>${se(z.summary.made)}</p><p class="chips">${q.map(le).join("")}</p>
      <p class="muted small">${se(Wp(dx(q)))}.</p>
      <p>${Pe(z.summary.released,{category:se(mt.categories[h.star.origin_category])})}${xe}</p><p class="chips">${$.map(le).join("")}</p>
      <p>${se(z.summary.cannot)}${xe}</p>
      ${[...ie.entries()].map(([Y,ne])=>`<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${Y}" aria-hidden="true"></i><b>${ga[Y].letter}</b> ${se(mt.categories[Y])}</span><p class="chips">${ne.map(le).join("")}</p></div>`).join("")}
      <p class="muted small">${se(z.summary.none_category)}</p>
      ${Be}<div id="finish-note"></div>`}function V(N){N.addEventListener("click",F=>{let q=F.target.closest("[data-goto]");if(!q)return;let $=w().find(ie=>ie.key===q.dataset.goto);$&&e&&e($)})}function L(N){let F=h.star,q=cs("star-info"),$=`${se(F.label)}: ${se(F.like)}`;if(N.kind==="stage"){let ie=N.stage,le=Gt[ie.fuel],xe=ye.keV_to_K.value,we=ie.core_temperature.value/xe,Be=ie.radius.value*ye.solar_radius.value;q.innerHTML=`<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${$}</div>
        <h3 class="card-label">${se(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${se(le.name)} (${le.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${se(Wp(ie.products.map(Y=>Gt[Y].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${dt(ie.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${dt(ie.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${dt(ie.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${dt(ie.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        <p class="live">Radius: ${Fe(ie.radius.value)} \xD7 ${dt(ye.solar_radius)} = ${Fe(Be,4)} km</p>
        ${n==="genchem"?`<p class="live">Core temperature as an energy: ${Fe(ie.core_temperature.value,3)} K \xF7 ${dt(ye.keV_to_K)} = ${Fe(we,3)} keV</p>`:""}
        <p class="note">${se(ie.remark||z.stages[ie.id].remark)}${ie.note?" "+se(ie.note):""}</p>
      </div>`}else{let ie=F.ending,le="";if(["whitedwarf","beyond","summary","nebula"].includes(N.kind)&&ie.remnant==="white dwarf"&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${dt(bi(F))}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${dt(ye.earth_radius)}</span></div>`),ie.remnant==="neutron star"&&["neutronstar","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${dt(ye.neutron_star_radius)}</span></div>`),ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Horizon radius</span><span class="num">${Fe(js(F),3)} km</span></div>`),q.innerHTML=`<div class="card">
        <div class="card-where muted small">${$}</div>
        <h3 class="card-label">${se(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${se(ws(ie.event))}, leaving a ${se(ie.remnant)}${os.has(ie.status)&&Ks()?` <span class="rv">${ie.status}: ${se(ie.source)}</span>`:""}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${dt(ie.remnant_mass)}</span></div>
          ${le}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        ${ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)?A():""}
      </div>`,ie.remnant!=="white dwarf"&&["supernova","neutronstar","blackhole","beyond","summary"].includes(N.kind)){let xe=document.createElement("div");xe.className="card",xe.innerHTML=`<h3 class="card-label">${se(z.cards.lightcurve.title)}</h3><p class="note">${Pe(z.cards.lightcurve.text,{},{html:!0})}</p>`;let we=document.createElement("div");we.className="chart",Hu(we),xe.appendChild(we),q.appendChild(xe)}if(n==="genchem"&&ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)){let xe=document.createElement("div");xe.className="card",xe.innerHTML=`<h3 class="card-label">${se(z.cards.clock.title)}</h3><p class="note">${se(z.cards.clock.text)}</p><div class="formula">${mn("clock")}</div>`;let we=document.createElement("div");we.className="chart plot",Gu(we),xe.appendChild(we),q.appendChild(xe)}}cs("scale-text").textContent=O}let O="\u2026";function j(N){if(N===O)return;O=N;let F=cs("scale-text");F&&(F.textContent=N)}function K(){let N=d.beat,{made:F,released:q,fuel:$}=$p(h,N);c.set(F,q,$)}return{periodic:c,showTab:l,setScale:j,setRun(N,F){h=N,d=F,u=null,p=-1,v=null,h.state||(h.state=new Map),m.innerHTML="",S()},update(){d.beat!==p&&(p=d.beat,o=!1,L(d.current),K()),b(d.item)},beatChanged(){o=!1},currentDone(){let N=d.item;return!N||!N.needs||f(N).done},focusAnswer(){l("eq");let N=m.querySelector("input:not([readonly]), .opt:not([disabled])");N&&N.focus()},showItem(N){x(N,N===d.item),l("eq")},allDone(){return w().every(N=>!N.needs||f(N).done)},refreshSummary(){u&&u.kind==="card"&&u.id==="summary"&&x(u,!0)},get tab(){return r}}}var px=.1;function Zp(n,{onPick:e}){let t=null,s=[],i=[];function a(c){t=c;let d=t.beats.filter(_=>_.kind==="stage").map(_=>Math.log10(Ip(_.stage.duration)/px));n.innerHTML=`<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;let u=n.querySelector(".tl-stages"),p=n.querySelector(".tl-ends");s=[],i=[],t.beats.forEach((_,f)=>{let m=document.createElement("button");m.type="button",m.className="tl-seg"+(_.kind==="stage"?"":" end");let T=_.kind==="stage"?Si(_.stage.duration):"",E=_.kind==="stage"&&os.has(_.stage.duration.status)&&Ks()?"\u2691 ":"";m.innerHTML=`<span class="fill" aria-hidden="true"></span><span class="t">${se(_.short)}</span>${T?`<span class="d">${E}${se(T)}</span>`:""}`,m.setAttribute("aria-label",`${_.name}${T?`, ${T}`:""}`),m.addEventListener("click",()=>e(f)),_.kind==="stage"?(m.style.flexGrow=String(d[_.stageIndex]),u.appendChild(m)):p.appendChild(m),s.push(m),i.push(m.querySelector(".fill"))});let v=()=>{let _=u.firstElementChild,f=n.querySelector(".tl-decade");f&&_&&_.clientWidth&&(f.style.width=`${Math.max(6,_.getBoundingClientRect().width/d[0])}px`)};requestAnimationFrame(v),n._ro||(n._ro=new ResizeObserver(()=>n._sizeKey&&n._sizeKey()),n._ro.observe(n)),n._sizeKey=v}let r=-1,o=-1;function l(c,h){c!==r&&(s.forEach((u,p)=>{u.classList.toggle("done",p<c),u.classList.toggle("current",p===c),p===c?u.setAttribute("aria-current","step"):u.removeAttribute("aria-current"),i[p].style.transform=`scaleX(${p<c?1:0})`}),r=c,o=-1);let d=Math.round(h*200)/200;d!==o&&(o=d,i[c].style.transform=`scaleX(${d})`)}return{build:a,update:l}}function Xp(n,e,t){let s=n.sampleRate,i=s*4,a=n.createBuffer(1,i,s),r=a.getChannelData(0),o=()=>(t=t*16807%2147483647)/2147483647*2-1,l=0,c=0;for(let d=0;d<i;d++){let u=o();e==="brown"?(l=(l+.02*u)/1.02,r[d]=l):r[d]=u,c=Math.max(c,Math.abs(r[d]))}for(let d=0;d<i;d++)r[d]/=c;let h=Math.round(s*.05);for(let d=0;d<h;d++){let u=d/h;r[d]=r[d]*u+r[i-h+d]*(1-u)}return a}var fx={hydrogen:55,helium:61.7,carbon:69.3,neon:77.8,oxygen:87.3,silicon:98,collapse:98,nebula:49,whitedwarf:220,supernova:41.2,neutronstar:196,blackhole:32.7,beyond:110,summary:110};function Yp(){let n=null,e=null,t=null,s=null,i=null,a={},r="",o=-1,l={on:!1,ready:!1,async enable(){let u=window.AudioContext||window.webkitAudioContext;return u?(n||d(new u),n.state==="suspended"&&await n.resume().catch(()=>{}),l.ready=n.state==="running",l.ready):!1},update(u,p,v,_){if(!n)return;let f=n.currentTime,m=u==="stage"?_:u,T=(w,g,A=.3)=>w.setTargetAtTime(g,f,A);T(e.gain,l.on?.9:0,.1);let E=fx[m]||55;T(a.humA.frequency,E,.8),T(a.humB.frequency,E*1.5*1.003,.8);let x=["hydrogen","helium","carbon","neon","oxygen","silicon"].indexOf(m);T(a.trem.frequency,x>=0?.25+.35*x:.2,1),T(a.humFilter.frequency,x>=0?220+80*x:260,1);let b=v?1:.55,S=u==="stage"||u==="collapse";T(a.hum.gain,(S?.32:u==="blackhole"?.4:u==="neutronstar"||u==="whitedwarf"?.08:u==="nebula"?.18:.12)*b),T(a.rumble.gain,(S?.22:u==="blackhole"?.3:.05)*b*(u==="collapse"?1+2*Math.max(0,p-.45):1)),T(a.wind.gain,u==="nebula"?.2*Math.sin(Math.PI*Math.min(1,p))*b:u==="supernova"?.25*(1-p)*b:0,.5),u==="collapse"&&p>.5&&T(a.humA.frequency,E*(1-.6*Math.min(1,(p-.5)/.3)),.2),u==="supernova"&&p<.05&&r!=="supernova"&&l.on&&h(),u!==r&&(r=u)},beat(){},hold(){c([660,990],.09,.5,"sine")},right(){c([660],.1,.16,"sine"),setTimeout(()=>c([880],.1,.25,"sine"),110)},wrong(){c([196],.12,.22,"triangle")},reveal(){c([523],.1,.4,"sine")}};function c(u,p,v,_){if(!n||!l.on||n.state!=="running")return;let f=n.currentTime;for(let m of u){let T=n.createOscillator(),E=n.createGain();T.type=_,T.frequency.value=m,E.gain.setValueAtTime(0,f),E.gain.linearRampToValueAtTime(p,f+.01),E.gain.exponentialRampToValueAtTime(1e-4,f+v),T.connect(E),E.connect(t),T.start(f),T.stop(f+v+.05)}}function h(){if(!n||n.state!=="running")return;let u=n.currentTime;if(u-o<2)return;o=u;let p=n.createBufferSource();p.buffer=i;let v=n.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(900,u),v.frequency.exponentialRampToValueAtTime(60,u+3.5);let _=n.createGain();_.gain.setValueAtTime(0,u),_.gain.linearRampToValueAtTime(.9,u+.04),_.gain.exponentialRampToValueAtTime(.001,u+4),p.connect(v),v.connect(_),_.connect(e),p.start(u),p.stop(u+4.2)}function d(u){n=u;let p=n.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.connect(n.destination),e=n.createGain(),e.gain.value=0,e.connect(p),t=n.createGain(),t.gain.value=1,t.connect(e),s=Xp(n,"white",777),i=Xp(n,"brown",4242);let v=(w,g=1)=>{let A=n.createBufferSource();return A.buffer=w,A.loop=!0,A.playbackRate.value=g,A.start(),A},_=(w,g,A=.7)=>{let I=n.createBiquadFilter();return I.type=w,I.frequency.value=g,I.Q.value=A,I},f=(w=0)=>{let g=n.createGain();return g.gain.value=w,g},m=(...w)=>{for(let g=0;g<w.length-1;g++)w[g].connect(w[g+1]);return w[w.length-1]};a.humA=n.createOscillator(),a.humA.type="triangle",a.humA.frequency.value=55,a.humB=n.createOscillator(),a.humB.type="sine",a.humB.frequency.value=82.5,a.humFilter=_("lowpass",240);let T=f(.75);a.trem=n.createOscillator(),a.trem.frequency.value=.25;let E=f(.25);a.trem.connect(E),E.connect(T.gain),a.trem.start(),a.hum=f(),a.humA.connect(a.humFilter),a.humB.connect(a.humFilter),m(a.humFilter,T,a.hum,e),a.humA.start(),a.humB.start(),a.rumble=f(),m(v(i,.7),_("lowpass",120),a.rumble,e);let x=_("bandpass",500,.8),b=n.createOscillator();b.frequency.value=.11;let S=f(180);b.connect(S),S.connect(x.frequency),b.start(),a.wind=f(),m(v(s,.95),x,a.wind,e)}return l}var mx="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Wu(n){n=(n||"").trim().toLowerCase().replace(/ /g,"");let e=n.indexOf("@");return e>=0?n.slice(0,e):n}function gx(n){let e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),s=n.length,i=s+9+63>>6<<6,a=new Uint8Array(i);a.set(n),a[s]=128;let r=s*8,o=new DataView(a.buffer);o.setUint32(i-4,r>>>0),o.setUint32(i-8,Math.floor(r/4294967296));let l=new Uint32Array(64),c=(d,u)=>d>>>u|d<<32-u;for(let d=0;d<i;d+=64){for(let x=0;x<16;x++)l[x]=o.getUint32(d+x*4);for(let x=16;x<64;x++){let b=c(l[x-15],7)^c(l[x-15],18)^l[x-15]>>>3,S=c(l[x-2],17)^c(l[x-2],19)^l[x-2]>>>10;l[x]=l[x-16]+b+l[x-7]+S>>>0}let[u,p,v,_,f,m,T,E]=t;for(let x=0;x<64;x++){let b=E+(c(f,6)^c(f,11)^c(f,25))+(f&m^~f&T)+e[x]+l[x]>>>0,S=(c(u,2)^c(u,13)^c(u,22))+(u&p^u&v^p&v)>>>0;E=T,T=m,m=f,f=_+b>>>0,_=v,v=p,p=u,u=b+S>>>0}t[0]=t[0]+u>>>0,t[1]=t[1]+p>>>0,t[2]=t[2]+v>>>0,t[3]=t[3]+_>>>0,t[4]=t[4]+f>>>0,t[5]=t[5]+m>>>0,t[6]=t[6]+T>>>0,t[7]=t[7]+E>>>0}let h=new Uint8Array(32);for(let d=0;d<8;d++)new DataView(h.buffer).setUint32(d*4,t[d]);return h}function vx(n,e,t,s){let i=s&&s.length?"|"+s.join("|"):"",a=gx(new TextEncoder().encode(e+"|"+Wu(t)+i)),r=0n;for(let l=0;l<5;l++)r=r<<8n|BigInt(a[l]);let o="";for(let l=0;l<8;l++)o+=mx[Number(r>>BigInt(35-5*l)&31n)];return`${n}-${o.slice(0,4)}-${o.slice(4)}`}var Jp=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Kp(n,e,t,s,i){return vx(n,e,t,[n,Math.round(s*2),i])}var Cn=n=>document.getElementById(n);function jp({progress:n}){let e=!!En.features.completion_code,t=Cn("codedlg"),s=null;function i(a){if(!e)return;s=a;let r=En.modes[a],o=r.extra_credit_points;t.innerHTML=`<div class="dlg">
      <div class="eyebrow accent">${se(r.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${Ms.length} stars in this mode: ${o} ${o===1?"point":"points"} of extra credit.</p>
      <label for="code-user">Your course username (the one you sign in with, not your email):</label>
      <div class="answer-row"><input id="code-user" class="blank wide code-user" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn primary" id="code-go">Show my code</button></div>
      <p id="code-err" class="no" aria-live="polite"></p>
      <div id="code-out" hidden aria-live="polite">
        <p>Your code for <b id="code-name"></b>:</p>
        <p class="code-val" id="code-val"></p>
        <p class="muted" id="code-meta"></p>
        <p>Enter your course username and this code in the course assignment.</p>
      </div>
      ${En.features.code_registered?"":'<p class="warnbox">This tool\u2019s code is not registered in the instructor\u2019s checker yet.</p>'}
      <p class="small muted">Your username is used only to make the code on this page. It is not saved or sent anywhere.</p>
      <button type="button" class="btn" id="code-close">Close</button>
    </div>`;let l=Cn("code-user"),c=()=>{let h=l.value.trim(),d=Wu(h);if(d.length<2){Cn("code-err").textContent="Type your course username first.",Cn("code-out").hidden=!0;return}Cn("code-err").textContent="";let u=Jp(new Date);Cn("code-val").textContent=Kp(r.code_prefix,r.code_secret,d,o,u),Cn("code-name").textContent=d,Cn("code-meta").textContent=`${o} ${o===1?"point":"points"} \xB7 ${u}`,Cn("code-out").hidden=!1};Cn("code-go").addEventListener("click",c),l.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c())}),Cn("code-close").addEventListener("click",()=>t.close()),t.addEventListener("close",()=>{t.innerHTML=""},{once:!0}),t.showModal?t.showModal():t.setAttribute("open",""),l.focus()}return{enabled:e,open:i,allDone:a=>Ms.every(r=>n[a].includes(r.id)),note(a,r,o){let l=Cn("finish-note");if(!l)return;if(!r){l.innerHTML="";return}let c=Ms.filter(p=>n[o].includes(p.id)).length,h=c===Ms.length,d=a.star.optional?" This is an extra star: the completion code does not need it.":"";l.innerHTML=`<p><b class="ok">This star is finished in this mode.</b>${d} Stars finished in this mode${d?" that the code needs":""}: ${c} of ${Ms.length}.</p>
        ${h&&e?'<button type="button" class="btn primary" id="btn-code">Get your completion code</button>':""}
        ${h?"":'<p class="small muted">Pick another star in the top bar to go on.</p>'}`;let u=Cn("btn-code");u&&u.addEventListener("click",()=>i(o))}}}var yx="http://www.w3.org/2000/svg",an=(n,e={},t)=>{let s=document.createElementNS(yx,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},wi=(n,e,t,s,i={})=>{let a=an("text",{x:e,y:t,...i},n);return a.textContent=s,a},_x=n=>"#"+n.map(e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)))).map(e=>e.toString(16).padStart(2,"0")).join("");function Qp({host:n,light:e}){let t=null,s=-1,i=null;function a(){let h=Zt.ppnet,d=h.lhs[0].n,u=ye.hydrogen_fusion_energy.value,p=u*ye.MeV_to_J.value*ye.avogadro.value/1e3,v=d*ye.hydrogen_molar_mass.value,_=p/v,f=ye.h2_combustion_molar.value/ye.h2_molar_mass.value,m=_/f,T=z.energy;n.innerHTML=`<p>${se(T.intro)}</p>
      <div class="card"><h3 class="card-label">${se(T.fusion_title)}</h3>
        <p class="small muted">${se(T.equation_line)}:</p>${Cr(h,null)}
        <p>${Pe(T.fusion_step1,{},{html:!0})}</p>
        <p>${se(T.fusion_step2)}</p>
        <div class="formula">${mn("molar")}</div>
        <p class="live">${Fe(u,4)} MeV \xD7 ${It(ye.MeV_to_J.value,10)} J/MeV \xD7 ${It(ye.avogadro.value,9)} /mol \xF7 1000 J/kJ<br>= ${It(p,4)} kJ per mole of helium-4</p>
        <p class="small">${se(T.data_says)} ${dt(ye.hydrogen_fusion_per_mol_he)}.</p>
        <p>${Pe(T.fusion_step3,{n:d})}</p>
        <p class="live">${d} \xD7 ${dt(ye.hydrogen_molar_mass)} = ${Fe(v,6)} g of hydrogen per mole of helium-4<br>
          ${It(p,4)} kJ \xF7 ${Fe(v,6)} g = ${It(_,4)} kJ/g</p>
        <p class="small">${se(T.data_says)} ${dt(ye.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${se(T.burn_title)}</h3>
        <p>${Pe(T.burn_step1,{},{html:!0})}</p>
        <p>${Pe(T.burn_step2,{},{html:!0})}</p>
        <p class="live">${Fe(ye.h2_combustion_molar.value,4)} kJ/mol \xF7 ${Fe(ye.h2_molar_mass.value,6)} g/mol = ${Fe(f,4)} kJ/g</p>
        <p class="small">${se(T.data_says)} ${dt(ye.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${se(T.ratio_title)}</h3>
        <p>${se(T.ratio)}</p>
        <p class="live">${It(_,4)} kJ/g \xF7 ${Fe(f,4)} kJ/g = ${It(m,3)}: fusion releases about ${It(m,2)} times more energy per gram</p>
        <p class="small">${se(T.data_says)} ${dt(ye.fusion_to_combustion_ratio)}.</p>
        <p class="note">${se(T.note)}</p>
      </div>`}function r(){e.innerHTML=`<p>${se(z.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`,c(e.querySelector("#lt-spec"))}function o(h){let d=e.querySelector("#lt-wien"),u=h.surface_temperature,p=u.value,v=ye.wien_constant.value,_=v/p,f=_*1e9,[m,T]=ye.visible_range.value,E=Mi(p).map(x=>Math.pow(x,2.1));d.innerHTML=`<h3 class="card-label">${se(z.stages[h.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${_x(E)}" aria-hidden="true"></span>
      <p>Surface temperature: ${dt(u)}</p></div>
      <p>${se(z.light.wien)}</p>
      <div class="formula">${mn("wien")}</div>
      <p class="live">\u03BB<sub>max</sub> = ${It(v,10)} m K \xF7 ${Fe(p,5)} K = ${It(_,3)} m = ${Fe(f,3)} nm</p>
      ${f<m||f>T?`<p class="note">${Pe(z.light.outside_visible,{},{html:!0})}</p>`:""}
      <div class="chart" id="lt-planck"></div>`,l(d.querySelector("#lt-planck"),p,f)}function l(h,d,u){let[b,S]=ye.visible_range.value,w=O=>14+(O-100)/2400*352,g=0,A=[];for(let O=0;O<=240;O++){let j=100+2400*O/240,K=Uu(j,d);A.push([j,K]),K>g&&(g=K)}let I=O=>14+(1-O/g)*136,R=Pe(z.light.planck_description,{temp:`${Fe(d,5)} K`,from:"100 nm",to:`${Fe(2500)} nm`,peak:`${Fe(u,3)} nm`}),P=an("svg",{viewBox:"0 0 380 190",role:"img","aria-label":R},h),V=an("linearGradient",{id:"vis-grad",x1:0,x2:1,y1:0,y2:0},an("defs",{},P));for(let[O,j]of z.light.spectrum_colors)an("stop",{offset:(O-b)/(S-b),"stop-color":j},V);an("rect",{x:w(b),y:14,width:w(S)-w(b),height:136,fill:"url(#vis-grad)",opacity:.35},P),an("line",{x1:14,x2:366,y1:150,y2:150,stroke:"#8B949C"},P);for(let O of[500,1e3,1500,2e3,2500])an("line",{x1:w(O),x2:w(O),y1:150,y2:154,stroke:"#8B949C"},P),wi(P,w(O),167,`${Fe(O)}`,{"text-anchor":"middle","font-size":11.5,fill:"#8B949C"});wi(P,380/2,185,"Wavelength (nm)",{"text-anchor":"middle","font-size":12,fill:"#A7AFB6"}),an("path",{d:A.map(([O,j],K)=>`${K?"L":"M"}${w(O).toFixed(1)} ${I(j).toFixed(1)}`).join(""),fill:"none",stroke:"#E3A535","stroke-width":2},P),u>=100&&u<=2500?(an("line",{x1:w(u),x2:w(u),y1:14,y2:150,stroke:"#ECE8DF","stroke-dasharray":"3 3"},P),wi(P,Math.min(276,w(u)+4),26,`peak ${Fe(u,3)} nm`,{"font-size":11.5,fill:"#ECE8DF"})):wi(P,18,26,`peak ${Fe(u,3)} nm, left of this plot`,{"font-size":11.5,fill:"#ECE8DF"});let L=document.createElement("p");L.className="muted small",L.textContent=`${z.light.planck_title}. ${R}`,h.appendChild(L)}function c(h){let d=[...Sr.lines].sort((g,A)=>g.nm-A.nm),u=[...new Set(d.map(g=>g.element))],[p,v]=ye.visible_range.value,_=380,f=92,m=10,T=10,E=g=>m+(g-p)/(v-p)*(_-m-T);h.innerHTML=`<h3 class="card-label">${se(z.light.match_title)}</h3><p>${se(z.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${se(z.light.spectrum_note)} Source of the wavelengths: ${se(Sr._about.source)}${Ks()?` <span class="rv">${se(Sr._about.status)}</span>`:""}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${se(z.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${u.slice().sort().map(g=>`<tr><td>${se(Gt[g].name)} (${g})</td><td>${Sr.lines.filter(A=>A.element===g).map(A=>`${A.nm.toFixed(1)} nm`).join(", ")}</td></tr>`).join("")}</tbody></table>`;let x=`An absorption spectrum from ${p} nm to ${v} nm with ${d.length} dark lines, numbered from short to long wavelength: ${d.map((g,A)=>`line ${A+1} at ${g.nm.toFixed(1)} nm`).join(", ")}.`,b=an("svg",{viewBox:`0 0 ${_} ${f}`,role:"img","aria-label":x},h.querySelector("#lt-spec-svg")),S=an("linearGradient",{id:"spec-grad",x1:0,x2:1,y1:0,y2:0},an("defs",{},b));for(let[g,A]of z.light.spectrum_colors)an("stop",{offset:(g-p)/(v-p),"stop-color":A},S);an("rect",{x:m,y:20,width:_-m-T,height:38,fill:"url(#spec-grad)"},b),d.forEach((g,A)=>{let I=E(g.nm);an("line",{x1:I,x2:I,y1:20,y2:58,stroke:"#000","stroke-width":1.6},b),wi(b,I,A%2?7:16,String(A+1),{"text-anchor":"middle","font-size":10.5,fill:"#ECE8DF"})});for(let g of[400,500,600,700])wi(b,E(g),74,`${g}`,{"text-anchor":"middle","font-size":11,fill:"#8B949C"});wi(b,_/2,89,"Wavelength (nm)",{"text-anchor":"middle","font-size":11.5,fill:"#A7AFB6"});let w=h.querySelector("#lt-lines");d.forEach((g,A)=>{let I=document.createElement("li"),R=`line-${A}`;I.innerHTML=`<label for="${R}">${Pe(z.light.line_prompt,{n:A+1,nm:`${g.nm.toFixed(1)} nm`})}</label>
        <select id="${R}"><option value="">Choose</option>${u.map(O=>`<option value="${O}">${se(Gt[O].name)}</option>`).join("")}</select>
        <span class="feedback" aria-live="polite"></span>`;let P=I.querySelector("select"),V=I.querySelector(".feedback"),L=0;P.addEventListener("change",()=>{if(P.value){if(P.value===g.element){V.innerHTML=`<b class="ok">${se(Pe(z.light.right,{element:Gt[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}</b>`,P.disabled=!0;return}if(L++,L>=Er){P.value=g.element,P.disabled=!0,V.innerHTML=`<b class="no">${se(z.tries.revealed)}</b> ${se(Pe(z.light.right,{element:Gt[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}`;return}V.textContent=`${Pe(z.light.wrong,{element:Gt[P.value].name})} ${Pe(z.tries.tries_left,{n:L})}`}}),w.appendChild(I)})}return{setRun(h){t=h,s=-1,i=null,a(),r()},update(h){if(h.beat===s)return;s=h.beat;let d=h.current,u=d.kind==="stage"?d.stage:t.lastStage.stage;u.id!==i&&(i=u.id,o(u))}}}var xx=[["m25",5,.6],["m15","supernova",.3],["m1","nebula",.5],["m60","blackhole",.6]],va=["low","medium","high"],ef=n=>{let e=[...n].sort((t,s)=>t-s);return e.length?e[Math.floor(e.length/2)]:NaN},tf=(n,e)=>{let t=[...n].sort((s,i)=>s-i);return t.length?t[Math.min(t.length-1,Math.floor(t.length*e))]:NaN},Rr=n=>Number.isFinite(n)?n.toFixed(1):"\u2013",Kl=n=>Number.isFinite(n)&&n>0?Math.round(1e3/n):"\u2013",bx=n=>new Promise(e=>setTimeout(e,n)),jl=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function nf(n){let{renderer:e}=n,t=e.getContext(),s="",i="";try{let w=t.getExtension("WEBGL_debug_renderer_info");s=String(t.getParameter(w?w.UNMASKED_RENDERER_WEBGL:t.RENDERER)),i=String(t.getParameter(w?w.UNMASKED_VENDOR_WEBGL:t.VENDOR))}catch{s="not reported"}let a=e.capabilities,r=[],o=0,l=null,c=w=>{if(requestAnimationFrame(c),o&&!document.hidden){let g=w-o;g<500&&(r.push(g),r.length>120&&r.shift(),l&&l(g))}o=w};requestAnimationFrame(c);let h=document.createElement("section");h.className="perf",h.setAttribute("aria-labelledby","perf-title"),h.innerHTML=`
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
    </div>`,document.body.appendChild(h);let d=w=>h.querySelector("#"+w),u=d("perf-fold"),p=d("perf-body");u.addEventListener("click",()=>{let w=p.hidden;p.hidden=!w,u.textContent=w?"Hide":"Show",u.setAttribute("aria-expanded",String(w))});let v=null,_=[];function f(){let w=n.state(),g=e.domElement,A=e.info.render,I=ef(r),R=tf(r,.95);return[["Frame rate",`${Kl(r.length?r.reduce((P,V)=>P+V,0)/r.length:NaN)} frames per second`],["Frame time",`median ${Rr(I)} ms \xB7 slowest 5 %: ${Rr(R)} ms`],["Graphics",`${n.tiers[w.tier].label}${w.auto?" (Auto)":""} \xB7 render scale ${w.scale.toFixed(2)}`],["Drawn",`${g.width} \xD7 ${g.height} pixels for a ${g.clientWidth} \xD7 ${g.clientHeight} view \xB7 device pixel ratio ${window.devicePixelRatio||1}`],["Per frame",`${A.calls} draw calls \xB7 ${A.triangles.toLocaleString("en-US")} triangles \xB7 ${A.points.toLocaleString("en-US")} points`],["Start check",w.benchMs?`${Rr(w.benchMs)} ms per frame (${Kl(w.benchMs)} frames per second)`:"not run (setting chosen by hand or in the address)"],["Graphics chip",`${s}${i&&!s.includes(i)?` (${i})`:""}`],["WebGL",`${a.isWebGL2?"2":"1"} \xB7 largest texture ${a.maxTextureSize} pixels \xB7 shader precision ${a.precision}`],["Device",`${navigator.hardwareConcurrency||"?"} processor threads \xB7 ${navigator.deviceMemory?navigator.deviceMemory+" GB memory":"memory not reported"} \xB7 screen ${screen.width} \xD7 ${screen.height}`]]}function m(){p.hidden||(d("perf-live").innerHTML=f().map(([w,g])=>`<dt>${jl(w)}</dt><dd>${jl(g)}</dd>`).join(""))}setInterval(m,500),m();function T(){if(!v)return"";let w=`<tr><th scope="col">View</th>${va.map(A=>`<th scope="col">${jl(n.tiers[A].label)}</th>`).join("")}</tr>`,g=_.map(A=>`<tr><th scope="row">${jl(A)}</th>${va.map(I=>{let R=v[I]&&v[I][A];return`<td>${R?`${Rr(R.med)} ms <span class="muted">(${Kl(R.med)} per second)</span>`:"\u2013"}</td>`}).join("")}</tr>`).join("");return`<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${w}</thead><tbody>${g}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`}function E(){let w=n.state(),g=[`${n.title}: device check, ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,location.href,navigator.userAgent,""];for(let[A,I]of f())g.push(`${A}: ${I}`);if(v){g.push("","Median time per frame (frames per second)"),g.push(["View".padEnd(34),...va.map(A=>n.tiers[A].label.padEnd(16))].join(""));for(let A of _)g.push([A.padEnd(34),...va.map(I=>{let R=v[I]&&v[I][A];return(R?`${Rr(R.med)} ms (${Kl(R.med)})`:"\u2013").padEnd(16)})].join(""));g.push(`Afterwards: ${n.tiers[w.tier].label}${w.auto?" (Auto)":""}`)}return g.join(`
`)}function x(w,g){return new Promise(A=>{let I=[],R=performance.now(),P=()=>{l=null,clearTimeout(V),A(I)},V=setTimeout(P,g);l=L=>{performance.now()-R>0&&I.push(L),I.length>=w&&P()}})}let b=!1;async function S(w={}){if(b||n.busy())return null;let g=w.frames||60,A=w.settle||500,I=w.limit||6e3;b=!0;let R=d("perf-test"),P=d("perf-status");R.disabled=!0,v={};let V=n.begin(),L=xx.map(([j,K,N])=>n.makePose(j,K,N));_=L.map(j=>j.label);let O=0;try{for(let j of va){n.setTier(j),v[j]={};for(let K=0;K<L.length;K++){O++,P.textContent=`Timing ${n.tiers[j].label}: ${_[K]} (${O} of ${va.length*L.length})\u2026`,n.pose(L[K]),await bx(K===0?A*2:A);let N=await x(g,I);v[j][_[K]]={med:ef(N),p95:tf(N,.95),n:N.length}}}}finally{n.pose(null),V(),b=!1,R.disabled=!1}return d("perf-results").innerHTML=T(),d("perf-text").value=E(),P.textContent="Done. The table is below; the setting is back to what it was.",v}return d("perf-test").addEventListener("click",()=>S()),d("perf-copy").addEventListener("click",async()=>{let w=E(),g=d("perf-text");g.value=w;let A=d("perf-status");try{await navigator.clipboard.writeText(w),A.textContent="Copied. Paste it into an email or a document."}catch{g.closest("details").open=!0,g.focus(),g.select(),A.textContent="This browser would not copy it. The text below is selected: copy it with the keyboard or the menu."}}),{runTest:S,reportText:E,get results(){return v}}}var Ql=()=>ye.sun_surface_temperature.value,_a=(n,e)=>n*n*(e/Ql())**4,Pr=n=>n.stages.map(e=>({id:e.id,t:e.surface_temperature.value,r:e.radius.value,l:_a(e.radius.value,e.surface_temperature.value)})),ya=400,us=300,ti=66,Ir=12,ei=12,ni=46,$u=[Math.log10(4e5),Math.log10(2500)],ec=[Math.log10(.3),Math.log10(3e6)],gn=n=>ti+($u[0]-Math.log10(n))/($u[0]-$u[1])*(ya-ti-Ir),pn=n=>us-ni-(Math.log10(n)-ec[0])/(ec[1]-ec[0])*(us-ei-ni),Sx=(n,e)=>n>=ti-.5&&n<=ya-Ir+.5&&e>=ei-.5&&e<=us-ni+.5,Lr=n=>n>=100?An(Number(n.toPrecision(2))):Fe(Number(n.toPrecision(2))),af=n=>Pe(z.hr.times_sun,{n:Lr(n)}),Nr=n=>`${An(n,{sig:da(n)})} K`,rf=n=>`${Fe(n)} ${n===1?"solar radius":"solar radii"}`,rn=n=>n.toFixed(1),Qs=(n,e,t,s,i="")=>`<text x="${rn(n)}" y="${rn(e)}" class="${s}"${i}>${se(t)}</text>`,sf=n=>n.map(e=>`${rn(gn(e.t))},${rn(pn(e.l))}`).join(" ");function of({mine:n=null,clip:e="hr-clip",label:t=""}={}){let s=[];s.push(`<svg viewBox="0 0 ${ya} ${us}" class="hr-svg" role="img" aria-label="${se(t)}">`),s.push(`<defs><clipPath id="${e}"><rect x="${ti}" y="${ei}" width="${ya-ti-Ir}" height="${us-ei-ni}"/></clipPath></defs>`);for(let a of[3e3,5e3,1e4,3e4,1e5,3e5])s.push(`<line x1="${rn(gn(a))}" x2="${rn(gn(a))}" y1="${ei}" y2="${us-ni}" class="hr-grid"/>`),s.push(Qs(gn(a),us-ni+16,a>=1e5?`${a/1e3},000`:An(a),"hr-tick",' text-anchor="middle"'));for(let a=0;a<=6;a++){let r=10**a;s.push(`<line x1="${ti}" x2="${ya-Ir}" y1="${rn(pn(r))}" y2="${rn(pn(r))}" class="hr-grid"/>`),s.push(Qs(ti-6,pn(r)+4,a===6?"1 million":An(r),"hr-tick",' text-anchor="end"'))}s.push(Qs((ti+ya-Ir)/2,us-8,z.hr.x,"hr-axis",' text-anchor="middle"')),s.push(Qs(13,(ei+us-ni)/2,z.hr.y,"hr-axis",` text-anchor="middle" transform="rotate(-90 13 ${(ei+us-ni)/2})"`)),s.push(`<g clip-path="url(#${e})">`);for(let a of[.1,1,10,100,1e3]){s.push(`<line x1="${rn(gn(4e5))}" y1="${rn(pn(_a(a,4e5)))}" x2="${rn(gn(2500))}" y2="${rn(pn(_a(a,2500)))}" class="hr-radius"/>`);let r=2500,o=_a(a,r);pn(o)<ei+10&&(o=10**(ec[1]-.12),r=Ql()*(o/(a*a))**.25);let l=gn(r),c=pn(o);Sx(l,c)&&s.push(Qs(l-4,c+12,a===1?z.hr.radius_line_one:Pe(z.hr.radius_line,{r:Fe(a)}),"hr-radius-label",' text-anchor="end"'))}let i=dn.map(a=>Pr(a)[0]).sort((a,r)=>r.t-a.t);s.push(`<polyline points="${sf(i)}" class="hr-ms"/>`),s.push(Qs(gn(i[0].t)+8,pn(i[0].l)-8,z.hr.main_sequence,"hr-ms-label"));for(let a of[...dn.filter(r=>r.id!==n),...dn.filter(r=>r.id===n)]){let r=Pr(a);s.push(`<g class="hr-track${a.id===n?" on":""}" data-star="${a.id}"><polyline points="${sf(r)}"/>`);for(let o of r)s.push(`<circle cx="${rn(gn(o.t))}" cy="${rn(pn(o.l))}" r="2"/>`);s.push(`${Qs(gn(r[0].t)-6,pn(r[0].l)+4,Fe(a.mass_solar),"hr-mass",' text-anchor="end"')}</g>`)}return s.push(`<circle cx="${rn(gn(Ql()))}" cy="${rn(pn(1))}" r="4" class="hr-sun"/>`),s.push(Qs(gn(Ql())+7,pn(1)+14,z.hr.sun,"hr-sun-label")),s.push('<circle r="9" class="hr-ring" opacity="0"/><circle r="5" class="hr-dot" opacity="0"/>'),s.push("</g></svg>"),s.join("")}function lf(n){n.innerHTML=`<section class="hr">
    <h3 class="card-label">${se(z.hr.title)}</h3>
    <p class="small">${se(z.hr.intro)}</p>
    <div class="chart plot" id="hr-chart"></div>
    <p class="small muted">${se(z.hr.others)}</p>
    <p class="small">${se(z.hr.how)}</p>
    <div class="formula">${mn("luminosity")}</div>
    <p class="small muted" id="hr-gone" hidden>${se(z.hr.gone)}</p>
    <table class="hr-table"><caption class="small">${se(z.hr.table_caption)}</caption>
      <thead><tr><th scope="col">${se(z.hr.col_stage)}</th><th scope="col">${se(z.hr.col_temp)}</th><th scope="col">${se(z.hr.col_lum)}</th><th scope="col">${se(z.hr.col_radius)}</th></tr></thead>
      <tbody id="hr-rows"></tbody></table>
  </section>`;let e=n.querySelector("#hr-chart"),t=null,s=null,i=null,a=null,r="",o=-1;function l(){e.innerHTML=of({mine:a?a.star.id:null,clip:"hr-clip"}),t=e.querySelector("svg"),i=t.querySelector(".hr-ring"),s=t.querySelector(".hr-dot"),r=""}function c(h){if(!a)return;let d=a.star,u=Pr(d),p=d.stages[d.stages.length-1],v=Pe(z.hr.description,{mass:d.label,t0:Nr(u[0].t),l0:Lr(u[0].l),last:z.stages[p.id].name.toLowerCase(),t1:Nr(u[u.length-1].t),l1:Lr(u[u.length-1].l)}),_=h&&h.current;if(_&&_.kind==="stage"){let f=u[_.stageIndex];v+=" "+Pe(z.hr.description_now,{stage:_.name.toLowerCase(),t:Nr(f.t),l:Lr(f.l)})}t.setAttribute("aria-label",v)}return{setRun(h){a=h,l();let d=Pr(a.star);n.querySelector("#hr-rows").innerHTML=a.star.stages.map((u,p)=>`<tr><th scope="row">${se(z.stages[u.id].name)}</th><td>${se(Nr(d[p].t))}</td><td>${se(af(d[p].l))}</td><td>${se(rf(u.radius.value))}</td></tr>`).join(""),o=-1,c(null)},update(h,d){if(!a||!t)return;d&&d.beat!==o&&(o=d.beat,c(d));let u=d&&d.current,p=!!h&&h.starVisible&&u&&(u.kind==="stage"||u.kind==="collapse");if(n.querySelector("#hr-gone").hidden=p||!u||u.kind==="stage",!p){r!=="off"&&(s.setAttribute("opacity",0),i.setAttribute("opacity",0),r="off");return}let v=h.starRadius/ye.solar_radius.value,_=_a(v,h.temp),f=gn(h.temp).toFixed(1),m=pn(_).toFixed(1),T=`${f},${m}`;if(T!==r){r=T;for(let E of[s,i])E.setAttribute("cx",f),E.setAttribute("cy",m),E.setAttribute("opacity",1)}}}}var Ve=n=>document.getElementById(n),Ei=new URLSearchParams(location.search),gf=Object.keys(En.modes),Dt=gf.includes(Ei.get("mode"))?Ei.get("mode"):null,Yn=dn.some(n=>n.id===Ei.get("star"))?Ei.get("star"):dn[0].id;Sp(Ei.get("review")==="1");var ii=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};ii.addEventListener&&ii.addEventListener("change",()=>{me&&(me.reduceMotion=ii.matches)});var Mx=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`,Hr={get(n,e){try{let t=localStorage.getItem(n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},vf="s2bh.prefs",yf="s2bh.progress",At=Object.assign({pause:!0,sound:!1,tier:"auto"},Hr.get(vf,{})),Aa=Object.assign({elements:[],nuclear:[],genchem:[]},Hr.get(yf,{})),ih=()=>Hr.set(vf,At),wx=()=>Hr.set(yf,Aa);if(document.fonts&&document.fonts.load)for(let n of['400 16px "Barlow Semi Condensed"','500 16px "Barlow Semi Condensed"','600 16px "Barlow Semi Condensed"','400 16px "IBM Plex Mono"','500 16px "IBM Plex Mono"',"16px KaTeX_Main","italic 16px KaTeX_Math","16px KaTeX_Size1","16px KaTeX_Size2"])document.fonts.load(n).catch(()=>{});document.title=En.title;for(let n of document.querySelectorAll("[data-title]"))n.textContent=En.title;if(!ip())throw document.body.classList.add("no-webgl"),Ve("nowebgl").hidden=!1,new Error("WebGL is not available");var Tx=Ve("gl"),ln=Ve("viewport"),ai=ap(Tx),ah=Ei.get("perf")==="1";ai.info.autoReset=!ah;var on=pp(ai),Ts=on.camera,Un="medium",kn=!0,Ai=1;function Fn(n){Un=n,Ai=nn[n].scale,on.setTier(nn[n]),Ea(),ri()}function Ea(){let n=Math.max(1,ln.clientWidth),e=Math.max(1,ln.clientHeight),t=nn[Un];ai.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxDpr)*Ai),ai.setSize(n,e,!1),on.resize(n,e,ai.getPixelRatio()),Ts.aspect=n/e,Ts.fov=Math.max(40,Xn.radToDeg(2*Math.atan(Math.tan(Xn.degToRad(26))/Ts.aspect))),Ts.updateProjectionMatrix()}new ResizeObserver(()=>Ea()).observe(ln);var Es="";function ri(){for(let n of document.querySelectorAll(".tierbar")){if(!n.childElementCount)for(let e of["auto","high","medium","low"]){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.tier=e,t.textContent=e==="auto"?"Auto":nn[e].label,t.addEventListener("click",()=>Ax(e)),n.appendChild(t)}n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tier===(kn?"auto":Un))))}for(let n of document.querySelectorAll(".tier-status"))n.textContent=Es}function Ax(n){if(At.tier=n,ih(),n==="auto"){kn=!0,Fn("medium"),xf(!1);return}kn=!1,Fn(n),Es=`Graphics: ${nn[n].label} (chosen by hand)`,ri()}var Fr=[],Ma=!1,_f=0,nc=n=>new Promise(e=>setTimeout(e,n));async function qu(n){Fr.length=0,Ma=!0;let e=performance.now();for(;Fr.length<n;){if(performance.now()-e>Ys.timeout){if(Ma=!1,Fr.length<15)return null;break}await nc(50)}Ma=!1;let t=[...Fr].sort((s,i)=>s-i);return t[Math.floor(t.length*.5)]*.5+t.reduce((s,i)=>s+i,0)/t.length*.5}async function xf(n){ju(!1),Es="Checking graphics\u2026",ri(),await nc(n?700:300);let e=await qu(Ys.frames);if(e!==null&&kn){if(e<Ys.fast){Fn("high"),await nc(600);let t=await qu(Ys.frames);t===null||t>Ys.keepHigh?Fn("medium"):e=t}else if(e>Ys.slow){Fn("low"),await nc(600);let t=await qu(Ys.frames);t!==null&&(e=t)}}_f=e||0,Es=e===null?`Graphics: ${nn[Un].label} (could not measure the frame rate)`:`Graphics: ${nn[Un].label} (${Math.round(1e3/e)} frames per second measured)`,ri(),ju(!0)}var rh=Ve("start");function Ex(){let n=Ve("start-modes");n.innerHTML=gf.map(t=>{let s=En.modes[t],i=Ms.filter(r=>Aa[t].includes(r.id)).length,a=En.features.completion_code?` \xB7 ${s.extra_credit_points} ${s.extra_credit_points===1?"point":"points"} of extra credit`:"";return`<div class="mode-card${Dt===t?" chosen":""}">
      <button type="button" class="btn mode-btn${!Dt||Dt===t?" primary":""}" data-mode="${t}" disabled><span class="mode-name">${se(s.label)}</span><span class="mode-for">${se(s.for)}</span></button>
      <p class="small muted">${i} of ${Ms.length} stars finished${a} \xB7 <a href="prelab/?mode=${t}">Pre-lab for this mode</a></p>
      ${Br.enabled&&Br.allDone(t)?`<button type="button" class="btn small-btn" data-code="${t}">Get your completion code</button>`:""}
    </div>`}).join(""),n.querySelectorAll(".mode-btn").forEach(t=>t.addEventListener("click",()=>oh(t.dataset.mode,Yn))),n.querySelectorAll("[data-code]").forEach(t=>t.addEventListener("click",()=>Br.open(t.dataset.code)));let e=Ve("start-stars");e.innerHTML=dn.map(t=>`<button type="button" class="chip" data-star="${t.id}" aria-pressed="${t.id===Yn}">${se(t.label)} <small>${se(t.like)}${t.optional?" \xB7 extra":""}</small></button>`).join(""),e.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{Yn=t.dataset.star,e.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",String(s===t)))})),Ve("start-prelab").href=Dt?`prelab/?mode=${Dt}`:"prelab/"}var Cx=!1;function ju(n){if(Cx=n,document.querySelectorAll(".mode-btn").forEach(e=>{e.disabled=!n;let t=e.querySelector(".mode-name");t.textContent=n?En.modes[e.dataset.mode].label:"Checking graphics\u2026"}),n&&Dt){let e=document.querySelector(`.mode-btn[data-mode="${Dt}"]`);e&&rh.contains(document.activeElement)===!1&&e.focus({preventScroll:!0})}}var gt=null,me=null,Yt=null,Or=null,Qu=null,bf=Zp(Ve("timeline"),{onPick:n=>{me.goto(n,0),me.playing=!0,Rn()}}),yn=Yp(),Br=jp({progress:Aa,store:Hr});function oh(n,e){Dt=n,Yn=e;let t=new URL(location.href);t.searchParams.set("mode",Dt),t.searchParams.set("star",Yn),history.replaceState(null,"",t),gt=Bu(Yn,Dt),me=new Ar(gt),me.pauseAtEquations=At.pause,me.reduceMotion=ii.matches,me.onHold=Rx,me.onBeatChange=()=>{Yt&&Yt.beatChanged(),yn.beat(me.current.kind)},Yt||(Yt=qp({mode:Dt,onGoto:Px,onChange:Ix,reachedEnd:()=>!!gt&&wa>=gt.beats.length-1}),Dt==="genchem"&&(Or=Qp({host:Ve("panel-energy"),light:Ve("panel-light")})),Qu=lf(Ve("panel-hr"))),Yt.setRun(gt,me),Or&&Or.setRun(gt),Qu.setRun(gt),bf.build(gt),document.body.classList.remove("starting"),rh.hidden=!0,Ve("mode-label").textContent=En.modes[Dt].label,Ve("prelab-link").href=`prelab/?mode=${Dt}`,document.querySelectorAll("#star-pick button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.star===Yn))),wa=0,ba="",th="",nh="",me.playing=!0,Rn(),Ea(),Ve("btn-play").focus({preventScroll:!0})}var wa=0,cf=-1,lc="pointer";window.addEventListener("keydown",()=>{lc="key"},!0);window.addEventListener("pointerdown",()=>{lc="pointer"},!0);function Rx(n){Rn(),yn.hold(),lc==="key"&&n.needs&&(document.activeElement===Ve("btn-play")||document.activeElement===document.body)&&setTimeout(()=>Yt.focusAnswer(),30)}function Ix(n,e){e.done&&n.needs?(yn[e.revealed?"reveal":"right"](),me.held&&me.item===n&&lc==="key"&&setTimeout(()=>(document.querySelector("#eq-now .after-actions button")||Ve("btn-play")).focus({preventScroll:!0}),60)):n.needs&&e.tries&&yn.wrong(),Sf(),Rn()}function Px(n){me.gotoItem(n),Yt.showItem(n),Rn()}function Sf(){if(!gt)return;let n=gt.beats.length-1;if(wa<n||!Yt.allDone()){Br.note(gt,!1);return}let e=Aa[Dt];e.includes(Yn)||(e.push(Yn),wx()),Br.note(gt,!0,Dt)}var zr=Ve("btn-play"),Mf=' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>',Lx="Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>."+Mf,Nx="Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown."+Mf;document.addEventListener("click",n=>{if(!n.target.closest("[data-goto-now]"))return;Yt.showTab("eq");let e=document.querySelector("#eq-now .card");if(e){e.scrollIntoView({block:"start",behavior:ii.matches?"auto":"smooth"});let t=e.querySelector("input:not([readonly]), .opt:not([disabled])");t&&t.focus({preventScroll:!0})}});var ac=!1;function wf(){if(me){if(me.playing){me.playing=!1,Rn();return}if(me.held&&!Yt.currentDone()){ac=!0,Yt.focusAnswer(),Rn();return}ac=!1,!(me.p>=1&&me.beat===gt.beats.length-1)&&(me.held=!1,me.playing=!0,Rn())}}function Ta(n){me&&(n>0?me.next():me.prev(),me.playing=!0,ac=!1,Rn())}zr.addEventListener("click",wf);Ve("btn-back").addEventListener("click",()=>Ta(-1));Ve("btn-fwd").addEventListener("click",()=>Ta(1));Ve("btn-prev-stage").addEventListener("click",()=>Ta(-1));Ve("btn-next-stage").addEventListener("click",()=>Ta(1));Ve("btn-cut").addEventListener("click",()=>{me&&(me.cutaway=!me.cutaway,Rn())});function Rn(){if(!me)return;let n=me.held&&!me.playing;Ve("ico-play").toggleAttribute("hidden",me.playing),Ve("ico-pause").toggleAttribute("hidden",!me.playing),zr.classList.toggle("held",n),zr.setAttribute("aria-label",me.playing?"Pause":n?"Continue":"Play"),zr.querySelector(".label").textContent=me.playing?"Pause":n?"Continue":"Play",Ve("btn-cut").setAttribute("aria-pressed",String(me.cutaway));let e=me.current;Ve("beat-count").textContent=e.kind==="stage"?`Stage ${e.stageIndex+1} of ${gt.beats.filter(t=>t.kind==="stage").length}`:"The ending",Ve("beat-name").textContent=e.name,Ve("btn-holds").setAttribute("aria-pressed",String(me.pauseAtEquations))}var Tf=Ve("btn-holds");function Af(){Tf.setAttribute("aria-pressed",String(At.pause)),Ve("ico-hold-on").toggleAttribute("hidden",!At.pause),Ve("ico-hold-off").toggleAttribute("hidden",At.pause)}Tf.addEventListener("click",()=>{At.pause=!At.pause,ih(),Af(),me&&(me.pauseAtEquations=At.pause)});Af();Ve("star-pick").innerHTML='<span class="star-pick-lbl" aria-hidden="true">Solar masses</span>'+dn.map(n=>`<button type="button" class="chip" data-star="${n.id}" aria-pressed="false" aria-label="${se(n.label)}" title="${se(ws(n.label))}: ${se(n.like)}">${Fe(n.mass_solar)}</button>`).join("");for(let n of document.querySelectorAll("#star-pick button"))n.addEventListener("click",()=>{!Dt||gt&&n.dataset.star===Yn||gt&&gt.beats.flatMap(t=>t.items).some(t=>{let s=gt.state.get(t.key)||{};return t.needs&&(s.done||s.tries)})&&!Aa[Dt].includes(Yn)&&!window.confirm("Start this star? Your answers for the current star are not kept.")||oh(Dt,n.dataset.star)});var eh=Ve("btn-sound"),Ef=0;function Cf(){eh.setAttribute("aria-pressed",String(At.sound)),eh.querySelector("span").textContent=At.sound?"Sound on":"Sound off"}eh.addEventListener("click",async()=>{At.sound=!At.sound,ih(),Cf(),At.sound&&(await yn.enable(),Ef=performance.now()+7e3),yn.on=At.sound});yn.on=!1;Cf();window.addEventListener("pointerdown",()=>{At.sound&&!yn.ready&&yn.enable().then(()=>{yn.on=At.sound})},{once:!0});window.addEventListener("keydown",()=>{At.sound&&!yn.ready&&yn.enable().then(()=>{yn.on=At.sound})},{once:!0});var lh=n=>{n.showModal?n.showModal():n.setAttribute("open","");let e=n.querySelector("h2");e&&(e.tabIndex=-1,e.focus({preventScroll:!0})),n.scrollTop=0;let t=n.querySelector("form");t&&(t.scrollTop=0)};Ve("btn-about").addEventListener("click",()=>lh(Ve("about")));Ve("btn-graphics").addEventListener("click",()=>lh(Ve("graphics")));Ve("start-about").addEventListener("click",()=>lh(Ve("about")));$x();document.addEventListener("keydown",n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!me||!rh.hidden)return;let e=n.target;e.closest&&e.closest("input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid")||(n.key===" "||n.key==="k"?(wf(),n.preventDefault()):n.key==="n"?Ta(1):n.key==="p"?Ta(-1):n.key==="c"&&Ve("btn-cut").click())});var vn=Ve("val-pop"),sc=null;document.addEventListener("click",n=>{let e=n.target.closest(".val");if(e){Dx(e),n.preventDefault();return}!vn.hidden&&!vn.contains(n.target)&&cc(!1)});function Dx(n){let e=Ep(Number(n.dataset.vref));if(!e)return;sc=n;let t={sourced:"sourced: taken from the source named",calculated:"calculated from other values in the data","to-verify":"to verify: a typical figure waiting for a check against its source",draft:"draft: a placeholder or a first version, not yet checked"}[e.status]||e.status;vn.innerHTML=`<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">\xD7</button></div>
    <p class="pop-val">${n.innerHTML.replace(/<span class="rv-mark".*?<\/span>/,"")}</p>
    <p><span class="muted">Source:</span> ${se(e.source||"not given")}</p>
    <p><span class="muted">Status:</span> ${se(t)}</p>${e.note?`<p class="muted small">${se(e.note)}</p>`:""}`,vn.hidden=!1;let s=n.getBoundingClientRect(),i=Math.min(340,window.innerWidth-24);vn.style.width=`${i}px`,vn.style.left=`${Math.max(12,Math.min(window.innerWidth-i-12,s.left))}px`;let a=s.bottom+8+vn.offsetHeight<window.innerHeight;vn.style.top=`${a?s.bottom+8:Math.max(8,s.top-vn.offsetHeight-8)}px`,vn.querySelector(".pop-close").addEventListener("click",()=>cc(!0)),vn.querySelector(".pop-close").focus()}function cc(n){vn.hidden=!0,n&&sc&&sc.focus(),sc=null}vn.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),cc(!0))});window.addEventListener("scroll",()=>{vn.hidden||cc(!1)},!0);var Rf={yaw:0,pitch:0,zoom:1},As=new Map,Vr=0,ic=(n,e,t)=>Math.min(t,Math.max(e,n)),ch=()=>me?me.look:Rf;ln.addEventListener("pointerdown",n=>{if(!n.target.closest("button, a, .hud-controls")&&(As.set(n.pointerId,{x:n.clientX,y:n.clientY}),ln.setPointerCapture(n.pointerId),ln.classList.add("dragging"),As.size===2)){let[e,t]=[...As.values()];Vr=Math.hypot(e.x-t.x,e.y-t.y)}});ln.addEventListener("pointermove",n=>{let e=As.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,s=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY;let i=ch();if(As.size===1)i.yaw=ic(i.yaw-t*.006,-3,3),i.pitch=ic(i.pitch+s*.004,-.8,.8);else if(As.size===2){let[a,r]=[...As.values()],o=Math.hypot(a.x-r.x,a.y-r.y);Vr>0&&(i.zoom=ic(i.zoom*(Vr/Math.max(o,1)),.6,1.8)),Vr=o}});var If=n=>{As.delete(n.pointerId),Vr=0,As.size||ln.classList.remove("dragging")};ln.addEventListener("pointerup",If);ln.addEventListener("pointercancel",If);ln.addEventListener("wheel",n=>{if(!me)return;n.preventDefault();let e=ch();e.zoom=ic(e.zoom*Math.exp(n.deltaY*.0012),.6,1.8)},{passive:!1});ln.addEventListener("dblclick",()=>{let n=ch();n.yaw=0,n.pitch=0,n.zoom=1});function Zu(n,e){let t=ii.matches?0:Math.sin(e*.05)*.12,s=Math.PI/4+n.yaw+t,i=.32+n.pitch,a=5.2*n.zoom;Ts.position.set(Math.sin(s)*Math.cos(i)*a,Math.sin(i)*a,Math.cos(s)*Math.cos(i)*a),Ts.lookAt(0,0,0)}var Pf=Ve("labels"),Xu=Ve("badges"),uf=Ve("scalebar"),Yu=Ve("flash"),Sa=new Map,rc=document.createElement("div");rc.className="sun-marker";Pf.appendChild(rc);var uc=document.createElementNS("http://www.w3.org/2000/svg","svg");uc.setAttribute("class","leaders");uc.setAttribute("aria-hidden","true");Ve("labels").appendChild(uc);var hf="";function Ux(n){let e=n.map(t=>t.map(s=>s.toFixed(0)).join(",")).join(";");e!==hf&&(hf=e,uc.innerHTML=n.map(([t,s,i,a])=>`<circle cx="${t.toFixed(1)}" cy="${s.toFixed(1)}" r="2.6"/><polyline points="${t.toFixed(1)},${s.toFixed(1)} ${(i-10).toFixed(1)},${a.toFixed(1)} ${i.toFixed(1)},${a.toFixed(1)}"/>`).join(""))}function Dr(n,e){let t=Sa.get(n);return t||(t=document.createElement("div"),t.className="tag",Pf.appendChild(t),Sa.set(n,t),t._text=""),t._text!==e&&(t._text=e,t.textContent=e,t._w=0),t._used=!0,t}var si=new H;function df(n){let e=Math.floor(Math.log10(n)),t=n/10**e;return(t>=5?5:t>=2?2:1)*10**e}var oc="";function kx(n,e,t){let s=on.pixelsPerUnit(t),i=n.kmPerUnit/s,a=ye.solar_radius.value,r=i*120,o,l="";if(r>=a){let E=df(r/a);r=E*a,o=`${Fe(E)} ${E===1?"solar radius":"solar radii"}`,l=` (${An(r)} km)`}else r=df(r),o=`${An(r)} km`;let c=r/i;uf.querySelector(".bar").style.width=`${c.toFixed(1)}px`;let h=o+l;h!==oc&&(oc=h,uf.querySelector(".lbl").textContent=h,Yt&&Yt.setScale(`bar = ${h}`));let d=[];if(n.zoom){let E=n.zoom.factor,x=E>1,b=x?E:1/E,S=b>=1e6?An(Number(b.toPrecision(2))):Fe(Number(b.toPrecision(2)));d.push(`<span class="badge zoom">${se(Pe(x?z.view.zoom_in:z.view.zoom_out,{factor:"\xD7"+S}))}</span>`)}n.notToScale&&d.push(`<span class="badge">${se(z.view.not_to_scale)}</span>`),n.illustration&&d.push(`<span class="badge">${se(z.view.illustration)}</span>`),performance.now()<Ef&&d.push(`<span class="badge">${se(z.view.sound_note)}</span>`);let u=d.join("");Xu._html!==u&&(Xu._html=u,Xu.innerHTML=u);let p=Math.round(n.flash*100)/100;Yu._f!==p&&(Yu._f=p,Yu.style.opacity=String(p));for(let E of Sa.values())E._used=!1,E._fixed=null;let v=[];if(gt&&n.cut>.5&&n.layers&&n.layers.length&&n.starVisible){let E=[];n.layers.forEach((S,w)=>{if(S.outer<.02)return;let g=S.role==="envelope"?S.fuel==="He"?z.view.layer_envelope_he:z.view.layer_envelope:S.role==="iron"?z.view.layer_iron:Pe(S.role==="core"?z.view.layer_core:z.view.layer_shell,{fuel:ws(Dn(S.fuel))}),A=on.project(on.layerAnchor(w,S.inner,S.outer,si),e,t);A&&E.push({key:"layer"+w,name:g,anchor:A,order:S.role==="iron"?1e3:w})}),E.sort((S,w)=>S.order-w.order);let x=on.project(on.starCenter(si),e,t),b=n.starRadius/n.kmPerUnit*s;if(x&&e>=520){let S=E.map(R=>{let P=Dr(R.key,R.name);return P._w||(P._w=P.offsetWidth,P._h=P.offsetHeight),P}),w=Math.max(...S.map(R=>R._w)),g=(S[0]?S[0]._h:24)+5,A=x.x+b*.98+26;A+w>e-8&&(A=Math.max(8,e-w-8));let I=x.y-(E.length-1)*g/2;I=Math.max(52,Math.min(t-70-E.length*g,I)),E.forEach((R,P)=>{let V=S[P];V._fixed={x:A,y:I+P*g},v.push([R.anchor.x,R.anchor.y,A,I+P*g+V._h/2])})}else E.forEach(S=>{let w=Dr(S.key,S.name);w._x=S.anchor.x,w._y=S.anchor.y})}Ux(v);let _=n.layout,f=!1;if(gt&&_&&_.sun!==null&&n.starVisible){let E=on.project(on.sunCenter(si),e,t);if(E){let x=Dr("sun",_.sunDraw?z.view.sun_label:z.view.sun_tiny_label);x.classList.add("sun-tag"),x._w||(x._w=x.offsetWidth,x._h=x.offsetHeight);let b=_.sunDraw?_.sunR*s:7;x._fixed={x:Math.max(6,Math.min(e-x._w-6,E.x-x._w/2)),y:Math.max(56,E.y-b-10-x._h)},_.sunDraw||(f=!0,rc.style.transform=`translate(${(E.x-7).toFixed(1)}px, ${(E.y-7).toFixed(1)}px)`)}}if(rc.style.opacity=f?"1":"0",n.earthLabel){si.set(1,0,0).applyQuaternion(Ts.quaternion).multiplyScalar(n.earthOffset/n.kmPerUnit),si.addScaledVector(new H(0,1,0).applyQuaternion(Ts.quaternion),n.earthRadius/n.kmPerUnit*1.25);let E=on.project(si,e,t);if(E){let x=Dr("earth",z.view.earth_label);x._x=E.x,x._y=E.y-6}}if(n.remnant&&n.remnantAlpha>.5&&gt){let E=n.remnant==="wd"?z.endings.whitedwarf.name:z.endings.neutronstar.name;si.set(0,1,0).applyQuaternion(Ts.quaternion).multiplyScalar(n.remnantRadius/n.kmPerUnit*1.6+.12);let x=on.project(si,e,t);if(x){let b=Dr("remnant",E);b._x=x.x,b._y=x.y-6}}let m=[];for(let E of Sa.values())!E._used||!E._fixed||(m.push({x:E._fixed.x,y:E._fixed.y,w:E._w,h:E._h}),E.style.transform=`translate(${E._fixed.x.toFixed(1)}px, ${E._fixed.y.toFixed(1)}px)`,E.style.opacity="1");let T=[...Sa.values()].filter(E=>E._used&&!E._fixed).sort((E,x)=>E._y-x._y);for(let E of T){E._w||(E._w=E.offsetWidth,E._h=E.offsetHeight);let x=E._x+10,b=E._y-E._h/2;x=Math.min(e-E._w-6,Math.max(6,x));for(let S=0;S<6;S++){let w=m.find(g=>x<g.x+g.w+4&&x+E._w+4>g.x&&b<g.y+g.h+2&&b+E._h+2>g.y);if(!w)break;b=w.y+w.h+3}m.push({x,y:b,w:E._w,h:E._h}),E.style.transform=`translate(${x.toFixed(1)}px, ${b.toFixed(1)}px)`,E.style.opacity="1"}for(let E of Sa.values())E._used||(E.style.opacity="0")}var th="",ba="",nh="",pf=0,Fx=Ve("caption"),ff=Ve("view-desc"),Ox=Ve("view-desc-visible");function Lf(){let n=gt.star;return{remnant_mass:n.ending.remnant_mass,white_dwarf_radius:bi(n),horizon_radius:{value:Number(js(n).toPrecision(3)),unit:"km",status:"calculated"}}}function Bx(){let n=me.current;if(n.kind==="stage"){let e=n.stage;return me.captionPhase===0?Pe(z.stage_caption,{stage:n.name,core_temperature:e.core_temperature,fuel:Dn(e.fuel),products:Mx(e.products.map(Dn))}):`${Pe(z.stage_duration,{duration:e.duration})} ${e.remark||z.stages[e.id].remark}${e.note?" "+e.note:""}`}return Pe(me.caption,Lf())}function zx(n){let e=me.current,t=gt.star,s=n.zoom?" "+Pe(n.zoom.factor>1?z.view.zoom_in:z.view.zoom_out,{factor:"\xD7"+Fe(Number((n.zoom.factor>1?n.zoom.factor:1/n.zoom.factor).toPrecision(2)))})+".":"",i;if(e.kind==="stage"||e.kind==="collapse"){let a=e.kind==="stage"?e.stage:gt.lastStage.stage;i=Pe(z.view.star,{mass:t.label,stage:e.kind==="stage"?e.name:z.endings.collapse.name,color:Rp(a.surface_temperature.value),radius:a.radius}),n.cut>.5&&(i+=" "+Pe(z.view.cutaway,{layers:n.layers.map(r=>r.role==="envelope"?r.fuel==="He"?z.view.layer_envelope_he:z.view.layer_envelope:r.role==="iron"?z.view.layer_iron:Pe(r.role==="core"?z.view.layer_core:z.view.layer_shell,{fuel:Dn(r.fuel)})).join("; ")})),e.kind==="collapse"&&(i+=" "+z.view.collapse),n.layout&&e.kind==="stage"&&n.layout.sunOn&&(i+=" "+(a.radius.value<1?z.view.sun_bigger:Pe(n.layout.sunDraw?z.view.sun:z.view.sun_tiny,{ratio:Fe(a.radius.value)})))}else i=Pe(z.view[n.view]||z.view.summary,{...Lf(),remnant:t.ending.remnant});return`${i}${s} Scale bar: ${oc}.`}var Vx=Mi(ye.sun_surface_temperature.value),xa=0;function Hx(n,e){if(me.current.kind!=="stage"||!n.starVisible)return;let s=ln.clientWidth,i=ln.clientHeight,a=n.cut>.5&&s>=520?190:0;xa=ii.matches?a:xa+(a-xa)*Math.min(1,e*5),Math.abs(xa-a)<.5&&(xa=a);let r=on.pixelsPerUnit(i),o=n.starRadius/n.kmPerUnit*r,l=n.starRadius/ye.solar_radius.value,c=l>=2||l<.9,h=18,d=14,u=24,p=s-2*u-xa,v=p*.94,_=c?(v-h)/(2*o*(1+1/l)):v/(2*o);c&&2*o*_/l<d&&(_=(v-h-d)/(2*o)),_=Math.max(.05,Math.min(1,_));let f=c?Math.max(d,2*o*_/l):0,m=2*o*_+(c?h+f:0),T=u+(p-m)/2,E=b=>(b-s/2)/r;n.kmPerUnit/=_;let x=ye.solar_radius.value/n.kmPerUnit;n.layout={main:E(T+(c?f+h:0)+o*_),sun:c?E(T+f/2):null,sunR:x,sunDraw:2*x*r>=3,sunRgb:Vx,sunOn:c}}var sh=performance.now(),Ur=0,tc=0,Ju=0,mf=60,kr=0;function Gx(n){if(tc+=n,Ju++,tc>.5&&(mf=Ju/tc,tc=0,Ju=0),!kn||!me||!me.playing||Ma){kr=0;return}if(mf<gr.fps?kr+=n:kr=0,kr>gr.seconds){kr=0;let e=nn[Un];Ai-gr.step>=e.minScale-1e-6?(Ai-=gr.step,Ea()):zl.indexOf(Un)>0&&(Fn(zl[zl.indexOf(Un)-1]),Es=`Graphics: ${nn[Un].label} (lowered automatically)`,ri())}}var uh={freeze:!1},Ti=null;function Nf(n){requestAnimationFrame(Nf);let e=Math.max(0,(n-sh)/1e3),t=Math.min(.1,e);if(sh=n,uh.freeze)return;Ma&&!document.hidden&&e<.5&&Fr.push(e*1e3),Ur+=t*(ii.matches?.35:1),!document.hidden&&e<.5&&Gx(e);let s;Ti?(s=Ti.frame(0),Zu(Ti.look,Ur)):me?(s=me.frame(t),me.beat>wa&&(wa=me.beat,wa===gt.beats.length-1&&Sf()),me.beat!==cf&&(cf=me.beat,Rn()),Zu(me.look,Ur),Hx(s,t)):(s=Lp(),Zu(Rf,Ur)),on.update(t,Ur,s),ah&&ai.info.reset(),on.render();let i=ln.clientWidth,a=ln.clientHeight;if(kx(s,i,a),me){Yt.update(),bf.update(me.beat,me.p);let r=me.held&&!me.playing,o=r?ac&&!Yt.currentDone()?Nx:Lx:Bx();o!==th&&(th=o,Fx.innerHTML=r?o:se(o));let l=Ti?ba:zx(s);l!==ba&&(ba=l,Ox.textContent=l,pf=n);let c=`${me.beat}|${me.cutaway}|${s.view||""}`;c!==nh&&!s.zoom&&!Ti&&n-pf>700&&(nh=c,ff.textContent!==l&&(ff.textContent=l)),!me.playing&&zr.getAttribute("aria-label")==="Pause"&&Rn(),yn.update(me.current.kind,me.p,me.playing,me.current.kind==="stage"?me.current.stage.id:null),Or&&Or.update(me),Yt.tab==="hr"&&!Ti&&Qu.update(s,me)}else{let r=`${z.view.start} Scale bar: ${oc}.`;r!==ba&&(ba=r,Ve("start-desc").textContent=r)}}Ex();document.body.classList.add("starting");Ea();var Ku=Ei.get("tier");nn[Ku]?(kn=!1,Fn(Ku),Es=`Graphics: ${nn[Ku].label} (chosen in the address)`):nn[At.tier]?(kn=!1,Fn(At.tier),Es=`Graphics: ${nn[At.tier].label} (chosen by hand)`):Fn("medium");ri();requestAnimationFrame(n=>{sh=n,Nf(n)});kn?xf(!0):ju(!0);ri();if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){let n=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}var Wx=ah?nf({renderer:ai,title:En.title,tiers:nn,state:()=>({tier:Un,auto:kn,scale:Ai,status:Es,benchMs:_f}),busy:()=>Ma,begin(){let n={tier:Un,auto:kn,scale:Ai,playing:!!me&&me.playing};return kn=!1,me&&(me.playing=!1),()=>{Fn(n.tier),Ai=n.scale,Ea(),kn=n.auto,me&&(me.playing=n.playing,Rn()),ri()}},setTier:Fn,pose(n){Ti=n},makePose(n,e,t){let s=new Ar(Bu(n,"nuclear"));return s.goto(typeof e=="number"?e:s.beats.findIndex(i=>i.kind===e),t),s.playing=!1,s.label=`${dn.find(i=>i.id===n).label}: ${s.current.name}`,s}}):null;function $x(){let n=new Set,e=t=>{if(Array.isArray(t))t.forEach(e);else if(t&&typeof t=="object"){typeof t.source=="string"&&t.status&&n.add(t.source);for(let s in t)s!=="source"&&e(t[s])}};e(dn),e(ye),Ve("about-list").innerHTML=z.about.map(t=>`<li>${se(t)}</li>`).join(""),Ve("about-sources").innerHTML=[...n].sort().map(t=>`<li>${se(t)}</li>`).join("")+`<li>Atomic masses: ${se(br._about.source)}</li><li>Origin of the elements: ${se(mt._about.source)} ${se(mt._about.license)}</li>`}function qx(n){if(!Zt[n.id])return null;let e=Yl(n.id,Dt);return e?e.answer:null}Object.defineProperties(uh,Object.getOwnPropertyDescriptors({get director(){return me},get run(){return gt},get panel(){return Yt},setTier:Fn,TIERS:nn,renderer:ai,view:on,startRun:oh,get tier(){return Un},get status(){return Es},progress:Aa,answer:qx,perf:Wx}));window.__sim=uh;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
