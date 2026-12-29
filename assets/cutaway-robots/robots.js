/* Three robots from cutaway, https://github.com/Nyxera0x/cutaway, MIT, Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt. Viewer by HCITExpert. Contains three.js (MIT, Copyright three.js authors). Licence texts: LICENSES.txt next to this file. */
var K0=0,su=1,j0=2;var Aa=1,Q0=2,Vi=3,dr=0,ri=1,ze=2,zs=0,bo=1,ru=2,ou=3,au=4,td=5;var Lr=100,ed=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,cd=203,cu=204,lu=205,ld=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,xd=214,Lc=0,Dc=1,Nc=2,ao=3,Uc=4,Fc=5,Oc=6,Bc=7,hu=0,_d=1,vd=2,ps=0,Ra=1,Ca=2,Pa=3,Ia=4,ts=5,La=6,Da=7;var uu=300,ks=301,fr=302,Na=303,Ua=304,zc=1e3,us=1001,kc=1002,Mn=1003,ul=1004;var du=1005;var ti=1006,yd=1007;var Dr=1008;var xi=1009,fu=1010,pu=1011,wo=1012,dl=1013,es=1014,oi=1015,wn=1016,fl=1017,pl=1018,Nr=1020,mu=35902,gu=35899,xu=1021,_u=1022,ns=1023,ds=1026,ms=1027,ml=1028,gl=1029,pr=1030,xl=1031;var _l=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,El=37496,Tl=37488,Al=37489,ka=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Hl=37820,Gl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ha=36285,$l=36286;var Qo=2300,Hc=2301,Pc=2302,qh=2303,Yh=2400,$h=2401,Zh=2402;var Md=3200;var Zl=0,Sd=1,Hs="",Un="srgb",ta="srgb-linear",ea="linear",en="srgb";var Ic=7680;var bd=519,wd=512,Ed=513,Td=514,vu=515,Ad=516,Rd=517,yu=518,Mu=519,Su=35044;var bu="300 es",ki=2e3,co=2001;function dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fp.Float16Array=Float16Array);function pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=na("canvas");return i.style.display="block",i}var u0={},lo=null;function ia(...i){let t="THREE."+i.shift();lo?lo("log",t,...i):console.log(t,...i)}function Pd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Pd(i);let t="THREE."+i.shift();if(lo)lo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Le(...i){i=Pd(i);let t="THREE."+i.shift();if(lo)lo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hi(...i){let t=i.join(" ");t in u0||(u0[t]=!0,Ne(...i))}function Id(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ld={[Lc]:Lc,[Nc]:Oc,[Uc]:Uc,[ao]:Fc,[Dc]:Dc,[Oc]:Nc,[Bc]:Bc,[Fc]:ao},fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],d0=1234567,Zo=Math.PI/180,ho=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function mp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gp(i,t,e){return i!==t?(e-i)/(t-i):0}function Jo(i,t,e){return(1-e)*i+e*t}function xp(i,t,e,n){return Jo(i,t,1-Math.exp(-e*n))}function _p(i,t=1){return t-Math.abs(wu(i,t*2)-t)}function vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sp(i,t){return i+Math.random()*(t-i)}function bp(i){return i*(.5-Math.random())}function wp(i){i!==void 0&&(d0=i);let t=d0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ep(i){return i*Zo}function Tp(i){return i*ho}function Ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Tu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kl={DEG2RAD:Zo,RAD2DEG:ho,generateUUID:Gs,clamp:Be,euclideanModulo:wu,mapLinear:mp,inverseLerp:gp,lerp:Jo,damp:xp,pingpong:_p,smoothstep:vp,smootherstep:yp,randInt:Mp,randFloat:Sp,randFloatSpread:bp,seededRandom:wp,degToRad:Ep,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:Cp,normalize:Tu,denormalize:Eu},Lu=class Lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var jt=Lu,ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||c!==d||l!==f||h!==m){let x=c*d+l*f+h*m+u*y;x<0&&(d=-d,f=-f,m=-m,y=-y,x=-x);let p=1-a;if(x<.9995){let v=Math.acos(x),M=Math.sin(v);p=Math.sin(p*v)/M,a=Math.sin(a*v)/M,c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+y*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+y*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Du=class Du{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(f0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(f0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Du.prototype.isVector3=!0;var tt=Du,yh=new tt,f0=new ln,Nu=class Nu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],x=s[3],p=s[6],v=s[1],M=s[4],_=s[7],E=s[2],S=s[5],g=s[8];return r[0]=o*y+a*v+c*E,r[3]=o*x+a*M+c*S,r[6]=o*p+a*_+c*g,r[1]=l*y+h*v+u*E,r[4]=l*x+h*M+u*S,r[7]=l*p+h*_+u*g,r[2]=d*y+f*v+m*E,r[5]=d*x+f*M+m*S,r[8]=d*p+f*_+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nu.prototype.isMatrix3=!0;var Fe=Nu,Mh=new Fe,p0=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:en,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var We=Pp();function Ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wr===void 0&&(Wr=na("canvas")),Wr.width=t.width,Wr.height=t.height;let s=Wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ds(e[n]/255)*255):e[n]=Ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sh(s[o].image)):r.push(Sh(s[o]))}else r=Sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Lp=0,bh=new tt,fi=class i extends fs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=ti,o=Dr,a=ns,c=xi,l=i.DEFAULT_ANISOTROPY,h=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Gs(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zc:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zc:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=uu;fi.DEFAULT_ANISOTROPY=1;var Uu=class Uu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],y=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(f+1)/2,E=(p+1)/2,S=(h+d)/4,g=(u+y)/4,T=(m+x)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=g/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;var tn=Uu,Vc=class extends fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hl=class hl{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,y,x)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,y,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,y=l*u;e[0]=d+y*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,y=l*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Np)}lookAt(t,e,n){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),tr.crossVectors(n,wi),tr.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),tr.crossVectors(n,wi)),tr.normalize(),ec.crossVectors(wi,tr),s[0]=tr.x,s[4]=ec.x,s[8]=wi.x,s[1]=tr.y,s[5]=ec.y,s[9]=wi.y,s[2]=tr.z,s[6]=ec.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],x=n[10],p=n[14],v=n[3],M=n[7],_=n[11],E=n[15],S=s[0],g=s[4],T=s[8],I=s[12],C=s[1],F=s[5],P=s[9],N=s[13],$=s[2],Z=s[6],et=s[10],L=s[14],ct=s[3],q=s[7],ot=s[11],At=s[15];return r[0]=o*S+a*C+c*$+l*ct,r[4]=o*g+a*F+c*Z+l*q,r[8]=o*T+a*P+c*et+l*ot,r[12]=o*I+a*N+c*L+l*At,r[1]=h*S+u*C+d*$+f*ct,r[5]=h*g+u*F+d*Z+f*q,r[9]=h*T+u*P+d*et+f*ot,r[13]=h*I+u*N+d*L+f*At,r[2]=m*S+y*C+x*$+p*ct,r[6]=m*g+y*F+x*Z+p*q,r[10]=m*T+y*P+x*et+p*ot,r[14]=m*I+y*N+x*L+p*At,r[3]=v*S+M*C+_*$+E*ct,r[7]=v*g+M*F+_*Z+E*q,r[11]=v*T+M*P+_*et+E*ot,r[15]=v*I+M*N+_*L+E*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],y=t[7],x=t[11],p=t[15],v=c*f-l*d,M=a*f-l*u,_=a*d-c*u,E=o*f-l*h,S=o*d-c*h,g=o*u-a*h;return e*(y*v-x*M+p*_)-n*(m*v-x*E+p*S)+s*(m*M-y*E+p*g)-r*(m*_-y*S+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],y=t[13],x=t[14],p=t[15],v=e*a-n*o,M=e*c-s*o,_=e*l-r*o,E=n*c-s*a,S=n*l-r*a,g=s*l-r*c,T=h*y-u*m,I=h*x-d*m,C=h*p-f*m,F=u*x-d*y,P=u*p-f*y,N=d*p-f*x,$=v*N-M*P+_*F+E*C-S*I+g*T;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/$;return t[0]=(a*N-c*P+l*F)*Z,t[1]=(s*P-n*N-r*F)*Z,t[2]=(y*g-x*S+p*E)*Z,t[3]=(d*S-u*g-f*E)*Z,t[4]=(c*C-o*N-l*I)*Z,t[5]=(e*N-s*C+r*I)*Z,t[6]=(x*_-m*g-p*M)*Z,t[7]=(h*g-d*_+f*M)*Z,t[8]=(o*P-a*C+l*T)*Z,t[9]=(n*C-e*P-r*T)*Z,t[10]=(m*S-y*_+p*v)*Z,t[11]=(u*_-h*S-f*v)*Z,t[12]=(a*I-o*F-c*T)*Z,t[13]=(e*F-n*I+s*T)*Z,t[14]=(y*M-m*E-x*v)*Z,t[15]=(h*E-u*M+d*v)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,y=o*h,x=o*u,p=a*u,v=c*l,M=c*h,_=c*u,E=n.x,S=n.y,g=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+_)*E,s[2]=(m-M)*E,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+p))*S,s[6]=(x+v)*S,s[7]=0,s[8]=(m+M)*g,s[9]=(x-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),c=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$i.copy(this);let l=1/o,h=1/a,u=1/c;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,e.setFromRotationMatrix($i),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ki,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,y;if(c)m=r/(o-r),y=o*r/(o-r);else if(a===ki)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===co)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ki,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,y;if(c)m=1/(o-r),y=o/(o-r);else if(a===ki)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===co)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hl.prototype.isMatrix4=!0;var fe=hl,Xr=new tt,$i=new fe,Dp=new tt(0,0,0),Np=new tt(1,1,1),tr=new tt,ec=new tt,wi=new tt,g0=new fe,x0=new ln,Ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return g0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(g0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return x0.setFromEuler(this),this.setFromQuaternion(x0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,_0=new tt,qr=new ln,Rs=new fe,nc=new tt,Go=new tt,Fp=new tt,Op=new ln,v0=new tt(1,0,0),y0=new tt(0,1,0),M0=new tt(0,0,1),S0={type:"added"},Bp={type:"removed"},Yr={type:"childadded",child:null},wh={type:"childremoved",child:null},Eh=!0,Th=!0,pi=class i extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Ns,n=new ln,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Fe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(v0,t)}rotateY(t){return this.rotateOnAxis(y0,t)}rotateZ(t){return this.rotateOnAxis(M0,t)}translateOnAxis(t,e){return _0.copy(t).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(v0,t)}translateY(t){return this.translateOnAxis(y0,t)}translateZ(t){return this.translateOnAxis(M0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Go,nc,this.up):Rs.lookAt(nc,Go,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Rs),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(S0),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(S0),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=t}};pi.DEFAULT_UP=new tt(0,1,0);var Ae=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),p=this._getHandJoint(l,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=wu(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return We.workingToColorSpace(Zn.copy(this),t),Math.round(Be(Zn.r*255,0,255))*65536+Math.round(Be(Zn.g*255,0,255))*256+Math.round(Be(Zn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(Zn.copy(this),e);let n=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=Un){We.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,n=Zn.g,s=Zn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(wr),Zi.s===0&&(Zi.h=wr.h),wr.s===0&&(wr.h=Zi.h);let n=Jo(Zi.h,wr.h,e),s=Jo(Zi.s,wr.s,e),r=Jo(Zi.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new ve;ve.NAMES=Dd;var ei=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ns,this.environmentIntensity=1,this.environmentRotation=new Ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new tt,Cs=new tt,Rh=new tt,Ps=new tt,$r=new tt,Zr=new tt,b0=new tt,Ch=new tt,Ph=new tt,Ih=new tt,Lh=new tn,Dh=new tn,Nh=new tn,ra=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ji.subVectors(t,e),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ji.subVectors(s,e),Cs.subVectors(n,e),Rh.subVectors(t,e);let o=Ji.dot(Ji),a=Ji.dot(Cs),c=Ji.dot(Rh),l=Cs.dot(Cs),h=Cs.dot(Rh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ps.x),c.addScaledVector(o,Ps.y),c.addScaledVector(a,Ps.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,n,s){return Ji.subVectors(n,e),Cs.subVectors(t,e),Ji.cross(Cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Ji.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,n),Zr.subVectors(r,n),Ch.subVectors(t,n);let c=$r.dot(Ch),l=Zr.dot(Ch);if(c<=0&&l<=0)return e.copy(n);Ph.subVectors(t,s);let h=$r.dot(Ph),u=Zr.dot(Ph);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector($r,o);Ih.subVectors(t,r);let f=$r.dot(Ih),m=Zr.dot(Ih);if(m>=0&&f<=m)return e.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Zr,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return b0.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(b0,a);let p=1/(x+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector($r,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vo),sc.subVectors(this.max,Vo),Jr.subVectors(t.a,Vo),Kr.subVectors(t.b,Vo),jr.subVectors(t.c,Vo),!Uh(kp,Jr,Kr,jr,sc)))return!1;er.subVectors(Kr,Jr),nr.subVectors(jr,Kr),Er.subVectors(Jr,jr);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Er.z,Er.y,er.z,0,-er.x,nr.z,0,-nr.x,Er.z,0,-Er.x,-er.y,er.x,0,-nr.y,nr.x,0,-Er.y,Er.x,0];return Uh(e,Jr,Kr,jr,sc)?(rc.crossVectors(er,nr),e=[rc.x,rc.y,rc.z],Uh(e,Jr,Kr,jr,sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Is=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Ki=new tt,ic=new Fn,Jr=new tt,Kr=new tt,jr=new tt,er=new tt,nr=new tt,Er=new tt,Vo=new tt,sc=new tt,rc=new tt,Tr=new tt,kp=[1,0,0,0,1,0,0,0,1];function Uh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Tr.fromArray(i,r);let a=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),c=t.dot(Tr),l=e.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pn=new tt,oc=new jt,Hp=0,di=class extends fs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tu(t,this.array)}};var mo=class extends di{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var go=class extends di{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends di{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=new Fn,Wo=new tt,Fh=new tt,mi=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(Fh)),this.expandByPoint(Wo.copy(t.center).sub(Fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,zi=new fe,Oh=new pi,Qr=new tt,Ei=new Fn,Xo=new Fn,ls=new tt,ac=new tt,cc=new tt,Ve=class i extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?go:mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,n){return zi.makeTranslation(t,e,n),this.applyMatrix4(zi),this}scale(t,e,n){return zi.makeScale(t,e,n),this.applyMatrix4(zi),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,Ei.min),cc.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(Ei.min,Xo.min),cc.addVectors(Ei.max,Xo.max),Ei.expandByPoint(ac),Ei.expandByPoint(cc)):(Ei.expandByPoint(Xo.min),Ei.expandByPoint(Xo.max))}Ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ls.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ls));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ls.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(t,l),ls.add(Qr)),s=Math.max(s,n.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new di(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new tt,c[I]=new tt;let h=new tt,u=new tt,d=new tt,f=new jt,m=new jt,y=new jt,x=new tt,p=new tt;function v(I,C,F){l[I]=l[C]=l[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,F),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(P),a[I].add(x),a[C].add(x),a[F].add(x),c[I].add(p),c[C].add(p),c[F].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let F=M[I],P=F.start,N=F.count;for(let $=P,Z=Math.min(t.count,P+N);$<Z;$+=3)v(t.getX($+0),t.getX($+1),t.getX($+2))}let _=new tt,E=new tt,S=new tt,g=new tt;function T(I){S.fromBufferAttribute(s,I),g.copy(S);let C=a[I];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),E.crossVectors(g,C);let P=E.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,P)}for(let I=0,C=n.count;I<C;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new tt,r=new tt,o=new tt,a=new tt,c=new tt,l=new tt,h=new tt,u=new tt;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),y=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ls.fromBufferAttribute(t,e),ls.normalize(),t.setXYZ(e,ls.x,ls.y,ls.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let y=0,x=c.length;y<x;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new di(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=Gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=w0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=w0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function w0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qn=new tt,Gi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new di(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tu(t,this.data.array)}},Bh=new tt,Wp=new tt,Xp=new Fe,ji=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bh.subVectors(n,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,sr=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=bo,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=lu,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ls=new tt,zh=new tt,lc=new tt,hc=new tt,aa=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ls.copy(this.origin).addScaledVector(this.direction,e),Ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zh.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),hc.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=hc.dot(this.direction),c=-hc.dot(lc),l=hc.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zh).addScaledVector(lc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ls.subVectors(t.center,this.origin);let n=Ls.dot(this.direction),s=Ls.dot(Ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ls)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,y=e.y-o.y,x=e.z-o.z,p=n.x-o.x,v=n.y-o.y,M=n.z-o.z,_=Math.abs(c),E=Math.abs(l),S=Math.abs(h),g,T,I,C,F,P,N,$,Z,et,L,ct;if(_>=E&&_>=S?(I=c,P=u,Z=m,ct=p,c>=0?(g=l,T=h,C=d,F=f,N=y,$=x,et=v,L=M):(g=h,T=l,C=f,F=d,N=x,$=y,et=M,L=v)):E>=S?(I=l,P=d,Z=y,ct=v,l>=0?(g=h,T=c,C=f,F=u,N=x,$=m,et=M,L=p):(g=c,T=h,C=u,F=f,N=m,$=x,et=p,L=M)):(I=h,P=f,Z=x,ct=M,h>=0?(g=c,T=l,C=u,F=d,N=m,$=y,et=p,L=v):(g=l,T=c,C=d,F=u,N=y,$=m,et=v,L=p)),I===0)return null;let q=g/I,ot=T/I,At=1/I,wt=C-q*P,re=F-ot*P,dt=N-q*Z,Gt=$-ot*Z,Zt=et-q*ct,oe=L-ot*ct,Kt=Zt*Gt-oe*dt,Ht=wt*oe-re*Zt,St=dt*re-Gt*wt;if(s){if(Kt<0||Ht<0||St<0)return null}else if((Kt<0||Ht<0||St<0)&&(Kt>0||Ht>0||St>0))return null;let at=Kt+Ht+St;if(at===0)return null;let Mt=At*(Kt*P+Ht*Z+St*ct);return(at>0?Mt<0:Mt>0)?null:this.at(Mt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},E0=new fe,Ar=new aa,uc=new mi,T0=new tt,dc=new tt,fc=new tt,pc=new tt,A0=new tt,R0=new tt,C0=new tt,mc=new jt,gc=new jt,xc=new jt,kh=new tn,_c=new tn,P0=new tt,vc=new tt,Ce=class extends pi{constructor(t=new Ve,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){_c.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(kh.fromBufferAttribute(o[l],e),a?_c.addScaledVector(kh,u):_c.addScaledVector(kh.sub(n),u))}n.add(_c)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(uc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(uc,T0)===null||Ar.origin.distanceToSquared(T0)>(t.far-t.near)**2))&&(E0.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(E0),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let x=d[m],p=o[x.materialIndex],v=Math.max(x.start,f.start),M=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let S=a.getX(_),g=a.getX(_+1),T=a.getX(_+2);s=yc(this,p,t,n,l,h,u,S,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let x=m,p=y;x<p;x+=3){let v=a.getX(x),M=a.getX(x+1),_=a.getX(x+2);s=yc(this,o,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let x=d[m],p=o[x.materialIndex],v=Math.max(x.start,f.start),M=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let S=_,g=_+1,T=_+2;s=yc(this,p,t,n,l,h,u,S,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let x=m,p=y;x<p;x+=3){let v=x,M=x+1,_=x+2;s=yc(this,o,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Yp(i,t,e,n,s,r,o,a){let c;if(t.side===ri?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===dr,a),c===null)return null;vc.copy(a),vc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vc);return l<e.near||l>e.far?null:{distance:l,point:vc.clone(),object:i}}function yc(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,dc),i.getVertexAttribute("position",c,fc),i.getVertexAttribute("position",l,pc);let h=Yp(i,t,e,n,dc,fc,pc,P0);if(h){let u=new tt;ra.getBarycoord(P0,dc,fc,pc,u),s&&(i.getVertexAttribute("uv",a,mc),i.getVertexAttribute("uv",c,gc),i.getVertexAttribute("uv",l,xc),h.uv=new jt().addScaledVector(mc,u.x).addScaledVector(gc,u.y).addScaledVector(xc,u.z)),r&&(i.getVertexAttribute("uv1",a,mc),i.getVertexAttribute("uv1",c,gc),i.getVertexAttribute("uv1",l,xc),h.uv1=new jt().addScaledVector(mc,u.x).addScaledVector(gc,u.y).addScaledVector(xc,u.z)),o&&(i.getVertexAttribute("normal",a,A0),i.getVertexAttribute("normal",c,R0),i.getVertexAttribute("normal",l,C0),h.normal=new tt().addScaledVector(A0,u.x).addScaledVector(R0,u.y).addScaledVector(C0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new tt,materialIndex:0};ra.getNormal(dc,fc,pc,d.normal),h.face=d,h.barycoord=u}return h}var ca=class extends fi{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Mn,h=Mn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class extends di{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},to=new fe,I0=new fe,Mc=[],L0=new Fn,$p=new fe,qo=new Ce,Yo=new mi,rr=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),L0.copy(t.boundingBox).applyMatrix4(to),this.boundingBox.union(L0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),Yo.copy(t.boundingSphere).applyMatrix4(to),this.boundingSphere.union(Yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),t.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,to),I0.multiplyMatrices(n,to),qo.matrixWorld=I0,qo.raycast(t,Mc);for(let o=0,a=Mc.length;o<a;o++){let c=Mc[o];c.instanceId=r,c.object=this,e.push(c)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,ml,oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rr=new mi,Zp=new jt(.5,.5),Sc=new tt,or=class{constructor(t=new ji,e=new ji,n=new ji,s=new ji,r=new ji,o=new ji){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],x=r[10],p=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-m,E-v).normalize(),s[1].setComponents(l+o,f+h,p+m,E+v).normalize(),s[2].setComponents(l+a,f+u,p+y,E+M).normalize(),s[3].setComponents(l-a,f-u,p-y,E-M).normalize(),n)s[4].setComponents(c,d,x,_).normalize(),s[5].setComponents(l-c,f-d,p-x,E-_).normalize();else if(s[4].setComponents(l-c,f-d,p-x,E-_).normalize(),e===ki)s[5].setComponents(l+c,f+d,p+x,E+_).normalize();else if(e===co)s[5].setComponents(c,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=Zp.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sc.x=s.normal.x>0?t.max.x:t.min.x,Sc.y=s.normal.y>0?t.max.y:t.min.y,Sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},D0=new fe,Xc=class i{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];D0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(D0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var la=class extends fi{constructor(t=[],e=ks,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Us=class extends fi{constructor(t,e,n=es,s,r,o,a=Mn,c=Mn,l,h=ds,u=1){if(h!==ds&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends Us{constructor(t,e=es,n=ks,s,r,o=Mn,a=Mn,c,l=ds){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ua=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function m(y,x,p,v,M,_,E,S,g,T,I){let C=_/g,F=E/T,P=_/2,N=E/2,$=S/2,Z=g+1,et=T+1,L=0,ct=0,q=new tt;for(let ot=0;ot<et;ot++){let At=ot*F-N;for(let wt=0;wt<Z;wt++){let re=wt*C-P;q[y]=re*v,q[x]=At*M,q[p]=$,l.push(q.x,q.y,q.z),q[y]=0,q[x]=0,q[p]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(wt/g),u.push(1-ot/T),L+=1}}for(let ot=0;ot<T;ot++)for(let At=0;At<g;At++){let wt=d+At+Z*ot,re=d+At+Z*(ot+1),dt=d+(At+1)+Z*(ot+1),Gt=d+(At+1)+Z*ot;c.push(wt,re,Gt),c.push(re,dt,Gt),ct+=6}a.addGroup(f,ct,I),f+=ct,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new tt,h=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ze=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],x=n/2,p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(f,2));function v(){let _=new tt,E=new tt,S=0,g=(e-t)/n;for(let T=0;T<=r;T++){let I=[],C=T/r,F=C*(e-t)+t;for(let P=0;P<=s;P++){let N=P/s,$=N*c+a,Z=Math.sin($),et=Math.cos($);E.x=F*Z,E.y=-C*n+x,E.z=F*et,u.push(E.x,E.y,E.z),_.set(Z,g,et).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-C),I.push(m++)}y.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let C=y[I][T],F=y[I+1][T],P=y[I+1][T+1],N=y[I][T+1];(t>0||I!==0)&&(h.push(C,F,N),S+=3),(e>0||I!==r-1)&&(h.push(F,P,N),S+=3)}l.addGroup(p,S,0),p+=S}function M(_){let E=m,S=new jt,g=new tt,T=0,I=_===!0?t:e,C=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,x*C,0),d.push(0,C,0),f.push(.5,.5),m++;let F=m;for(let P=0;P<=s;P++){let $=P/s*c+a,Z=Math.cos($),et=Math.sin($);g.x=I*et,g.y=x*C,g.z=I*Z,u.push(g.x,g.y,g.z),d.push(0,C,0),S.x=Z*.5+.5,S.y=et*.5*C+.5,f.push(S.x,S.y),m++}for(let P=0;P<s;P++){let N=E+P,$=F+P;_===!0?h.push($,$+1,N):h.push($+1,$,N),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ar=class i extends Ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new jt:new tt);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new tt,s=[],r=[],o=[],a=new tt,c=new fe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new tt)}r[0]=new tt,o[0]=new tt;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Be(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Be(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends Ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qc=class extends _o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var N0=new tt,U0=new tt,Hh=new Au,Gh=new Au,Vh=new Au,cn=class extends Ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new tt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(U0.subVectors(s[0],s[1]).add(s[0]),l=U0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(N0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=N0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),x<1e-4&&(x=y),Hh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,y,x),Gh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,y,x),Vh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,y,x)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Gh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Vh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Hh.calc(c),Gh.calc(c),Vh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function F0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Jp(i,t){let e=1-i;return e*e*t}function Kp(i,t){return 2*(1-i)*i*t}function jp(i,t){return i*i*t}function Ko(i,t,e,n){return Jp(i,t)+Kp(i,e)+jp(i,n)}function Qp(i,t){let e=1-i;return e*e*e*t}function tm(i,t){let e=1-i;return 3*e*e*i*t}function em(i,t){return 3*(1-i)*i*i*t}function nm(i,t){return i*i*i*t}function jo(i,t,e,n,s){return Qp(i,t)+tm(i,e)+em(i,n)+nm(i,s)}var da=class extends Ri{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends Ri{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y),jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Ri{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends Ri{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Ri{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Ri{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y),Ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(F0(a,c.x,l.x,h.x,u.x),F0(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:cn,CubicBezierCurve:da,CubicBezierCurve3:Yc,EllipseCurve:_o,LineCurve:fa,LineCurve3:$c,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),Jc=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gi=class extends Jc{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new jt(t,e),new jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new da(this.currentPoint.clone(),new jt(t,e),new jt(n,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new _o(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ci=class extends gi{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gi().fromJSON(s))}return this}};function im(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=cm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return xa(r,o,e,a,c,l,0),o}function Nd(i,t,e,n,s){let r;if(s===vm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=O0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=O0(o/n|0,i[o],i[o+1],r);return r&&vo(r,r.next)&&(va(r),r=r.next),r}function Cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vo(e,e.next)||yn(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?rm(i,n,s,r):sm(i)){t.push(c.i,i.i,l.i),va(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=om(Cr(i),t),xa(i,t,e,n,s,r,2)):o===2&&am(i,t,e,n,s,r):xa(Cr(i),t,e,n,s,r,1);break}}}function sm(i){let t=i.prev,e=i,n=i.next;if(yn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&$o(s,a,r,c,o,l,m.x,m.y)&&yn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(yn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),y=Math.max(a,c,l),x=Math.max(h,u,d),p=Jh(f,m,t,e,n),v=Jh(y,x,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&$o(a,h,c,u,l,d,M.x,M.y)&&yn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=y&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&$o(a,h,c,u,l,d,_.x,_.y)&&yn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&$o(a,h,c,u,l,d,M.x,M.y)&&yn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&$o(a,h,c,u,l,d,_.x,_.y)&&yn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function om(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vo(n,s)&&Fd(n,e,e.next,s)&&_a(n,s)&&_a(s,n)&&(t.push(n.i,e.i,s.i),va(e),va(e.next),e=i=s),e=e.next}while(e!==i);return Cr(e)}function am(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gm(o,a)){let c=Od(o,a);o=Cr(o,o.next),c=Cr(c,c.next),xa(o,t,e,n,s,r,0),xa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Nd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(mm(l))}s.sort(lm);for(let r=0;r<s.length;r++)e=hm(s[r],e);return e}function lm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hm(i,t){let e=um(i,t);if(!e)return t;let n=Od(e,i);return Cr(n,n.next),Cr(e,e.next)}function um(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(vo(i,e))return e;do{if(vo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ud(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);_a(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&dm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function dm(i,t){return yn(i.prev,i,t.prev)<0&&yn(t.next,i,i.next)<0}function fm(i,t,e,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pm(s)}function pm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ud(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $o(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ud(i,t,e,n,s,r,o,a)}function gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xm(i,t)&&(_a(i,t)&&_a(t,i)&&_m(i,t)&&(yn(i.prev,i,t.prev)||yn(i,t.prev,t))||vo(i,t)&&yn(i.prev,i,i.next)>0&&yn(t.prev,t,t.next)>0)}function yn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function Fd(i,t,e,n){let s=wc(yn(i,t,e)),r=wc(yn(i,t,n)),o=wc(yn(e,n,i)),a=wc(yn(e,n,t));return!!(s!==r&&o!==a||s===0&&bc(i,e,t)||r===0&&bc(i,n,t)||o===0&&bc(e,i,n)||a===0&&bc(e,t,n))}function bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wc(i){return i>0?1:i<0?-1:0}function xm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _a(i,t){return yn(i.prev,i,i.next)<0?yn(i,t,i.next)>=0&&yn(i,i.prev,t)>=0:yn(i,t,i.prev)<0||yn(i,i.next,t)<0}function _m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Od(i,t){let e=Kh(i.i,i.x,i.y),n=Kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function O0(i,t,e,n){let s=Kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jh=class{static triangulate(t,e,n=2){return im(t,e,n)}},Ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];B0(t),z0(n,t);let o=t.length;e.forEach(B0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,z0(n,e[c]);let a=jh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function B0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function z0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qi=class i extends Ve{constructor(t=new Ci([new jt(.5,.5),new jt(-.5,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ym,M,_=!1,E,S,g,T;if(p){M=p.getSpacedPoints(h),_=!0,d=!1;let mt=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,mt),S=new tt,g=new tt,T=new tt}d||(x=0,f=0,m=0,y=0);let I=a.extractPoints(l),C=I.shape,F=I.holes;!Ti.isClockWise(C)&&(C=C.reverse());for(let mt=0,Rt=F.length;mt<Rt;mt++){let Tt=F[mt];Ti.isClockWise(Tt)&&(F[mt]=Tt.reverse())}function N(mt){let Tt=10000000000000001e-36,Vt=mt[0];for(let Dt=1;Dt<=mt.length;Dt++){let ae=Dt%mt.length,pe=mt[ae],Se=pe.x-Vt.x,we=pe.y-Vt.y,De=Se*Se+we*we,O=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(Vt.x),Math.abs(Vt.y)),Wt=Tt*O*O;if(De<=Wt){mt.splice(ae,1),Dt--;continue}Vt=pe}}N(C),F.forEach(N);let $=F.length,Z=C;for(let mt=0;mt<$;mt++){let Rt=F[mt];C=C.concat(Rt)}function et(mt,Rt,Tt){return Rt||Le("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Rt,Tt)}let L=C.length;function ct(mt,Rt,Tt){let Vt,Dt,ae,pe=mt.x-Rt.x,Se=mt.y-Rt.y,we=Tt.x-mt.x,De=Tt.y-mt.y,O=pe*pe+Se*Se,Wt=pe*De-Se*we;if(Math.abs(Wt)>Number.EPSILON){let zt=Math.sqrt(O),$t=Math.sqrt(we*we+De*De),Ct=Rt.x-Se/zt,le=Rt.y+pe/zt,Yt=Tt.x-De/$t,ce=Tt.y+we/$t,D=((Yt-Ct)*De-(ce-le)*we)/(pe*De-Se*we);Vt=Ct+pe*D-mt.x,Dt=le+Se*D-mt.y;let A=Vt*Vt+Dt*Dt;if(A<=2)return new jt(Vt,Dt);ae=Math.sqrt(A/2)}else{let zt=!1;pe>Number.EPSILON?we>Number.EPSILON&&(zt=!0):pe<-Number.EPSILON?we<-Number.EPSILON&&(zt=!0):Math.sign(Se)===Math.sign(De)&&(zt=!0),zt?(Vt=-Se,Dt=pe,ae=Math.sqrt(O)):(Vt=pe,Dt=Se,ae=Math.sqrt(O/2))}return new jt(Vt/ae,Dt/ae)}let q=[];for(let mt=0,Rt=Z.length,Tt=Rt-1,Vt=mt+1;mt<Rt;mt++,Tt++,Vt++)Tt===Rt&&(Tt=0),Vt===Rt&&(Vt=0),q[mt]=ct(Z[mt],Z[Tt],Z[Vt]);let ot=[],At,wt=q.concat();for(let mt=0,Rt=$;mt<Rt;mt++){let Tt=F[mt];At=[];for(let Vt=0,Dt=Tt.length,ae=Dt-1,pe=Vt+1;Vt<Dt;Vt++,ae++,pe++)ae===Dt&&(ae=0),pe===Dt&&(pe=0),At[Vt]=ct(Tt[Vt],Tt[ae],Tt[pe]);ot.push(At),wt=wt.concat(At)}let re;if(x===0)re=Ti.triangulateShape(Z,F);else{let mt=[],Rt=[];for(let Tt=0;Tt<x;Tt++){let Vt=Tt/x,Dt=f*Math.cos(Vt*Math.PI/2),ae=m*Math.sin(Vt*Math.PI/2)+y;for(let pe=0,Se=Z.length;pe<Se;pe++){let we=et(Z[pe],q[pe],ae);Ht(we.x,we.y,-Dt),Vt===0&&mt.push(we)}for(let pe=0,Se=$;pe<Se;pe++){let we=F[pe];At=ot[pe];let De=[];for(let O=0,Wt=we.length;O<Wt;O++){let zt=et(we[O],At[O],ae);Ht(zt.x,zt.y,-Dt),Vt===0&&De.push(zt)}Vt===0&&Rt.push(De)}}re=Ti.triangulateShape(mt,Rt)}let dt=re.length,Gt=m+y;for(let mt=0;mt<L;mt++){let Rt=d?et(C[mt],wt[mt],Gt):C[mt];_?(g.copy(E.normals[0]).multiplyScalar(Rt.x),S.copy(E.binormals[0]).multiplyScalar(Rt.y),T.copy(M[0]).add(g).add(S),Ht(T.x,T.y,T.z)):Ht(Rt.x,Rt.y,0)}for(let mt=1;mt<=h;mt++)for(let Rt=0;Rt<L;Rt++){let Tt=d?et(C[Rt],wt[Rt],Gt):C[Rt];_?(g.copy(E.normals[mt]).multiplyScalar(Tt.x),S.copy(E.binormals[mt]).multiplyScalar(Tt.y),T.copy(M[mt]).add(g).add(S),Ht(T.x,T.y,T.z)):Ht(Tt.x,Tt.y,u/h*mt)}for(let mt=x-1;mt>=0;mt--){let Rt=mt/x,Tt=f*Math.cos(Rt*Math.PI/2),Vt=m*Math.sin(Rt*Math.PI/2)+y;for(let Dt=0,ae=Z.length;Dt<ae;Dt++){let pe=et(Z[Dt],q[Dt],Vt);Ht(pe.x,pe.y,u+Tt)}for(let Dt=0,ae=F.length;Dt<ae;Dt++){let pe=F[Dt];At=ot[Dt];for(let Se=0,we=pe.length;Se<we;Se++){let De=et(pe[Se],At[Se],Vt);_?Ht(De.x,De.y+M[h-1].y,M[h-1].x+Tt):Ht(De.x,De.y,u+Tt)}}}Zt(),oe();function Zt(){let mt=s.length/3;if(d){let Rt=0,Tt=L*Rt;for(let Vt=0;Vt<dt;Vt++){let Dt=re[Vt];St(Dt[2]+Tt,Dt[1]+Tt,Dt[0]+Tt)}Rt=h+x*2,Tt=L*Rt;for(let Vt=0;Vt<dt;Vt++){let Dt=re[Vt];St(Dt[0]+Tt,Dt[1]+Tt,Dt[2]+Tt)}}else{for(let Rt=0;Rt<dt;Rt++){let Tt=re[Rt];St(Tt[2],Tt[1],Tt[0])}for(let Rt=0;Rt<dt;Rt++){let Tt=re[Rt];St(Tt[0]+L*h,Tt[1]+L*h,Tt[2]+L*h)}}n.addGroup(mt,s.length/3-mt,0)}function oe(){let mt=s.length/3,Rt=0;Kt(Z,Rt),Rt+=Z.length;for(let Tt=0,Vt=F.length;Tt<Vt;Tt++){let Dt=F[Tt];Kt(Dt,Rt),Rt+=Dt.length}n.addGroup(mt,s.length/3-mt,1)}function Kt(mt,Rt){let Tt=mt.length;for(;--Tt>=0;){let Vt=Tt,Dt=Tt-1;Dt<0&&(Dt=mt.length-1);for(let ae=0,pe=h+x*2;ae<pe;ae++){let Se=L*ae,we=L*(ae+1),De=Rt+Vt+Se,O=Rt+Dt+Se,Wt=Rt+Dt+we,zt=Rt+Vt+we;at(De,O,Wt,zt)}}}function Ht(mt,Rt,Tt){c.push(mt),c.push(Rt),c.push(Tt)}function St(mt,Rt,Tt){Mt(mt),Mt(Rt),Mt(Tt);let Vt=s.length/3,Dt=v.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);Ft(Dt[0]),Ft(Dt[1]),Ft(Dt[2])}function at(mt,Rt,Tt,Vt){Mt(mt),Mt(Rt),Mt(Vt),Mt(Rt),Mt(Tt),Mt(Vt);let Dt=s.length/3,ae=v.generateSideWallUV(n,s,Dt-6,Dt-3,Dt-2,Dt-1);Ft(ae[0]),Ft(ae[1]),Ft(ae[3]),Ft(ae[1]),Ft(ae[2]),Ft(ae[3])}function Mt(mt){s.push(c[mt*3+0]),s.push(c[mt*3+1]),s.push(c[mt*3+2])}function Ft(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,t.options)}},ym={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new jt(r,o),new jt(a,c),new jt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new jt(o,1-c),new jt(l,1-u),new jt(d,1-m),new jt(y,1-p)]:[new jt(a,1-c),new jt(h,1-u),new jt(f,1-m),new jt(x,1-p)]}};function Mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ln=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],y=[],x=[];for(let p=0;p<h;p++){let v=p*d-o;for(let M=0;M<l;M++){let _=M*u-r;m.push(_,-v,0),y.push(0,0,1),x.push(M/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,_=v+l*(p+1),E=v+1+l*(p+1),S=v+1+l*p;f.push(M,_,S),f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Os=class i extends Ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new tt,m=new jt;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let x=y*(n+1);for(let p=0;p<n;p++){let v=p+x,M=v,_=v+n+1,E=v+n+2,S=v+1;a.push(M,_,S),a.push(_,E,S)}}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new tt,d=new tt,f=[],m=[],y=[],x=[];for(let p=0;p<=n;p++){let v=[],M=p/n,_=o+M*a,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let I=T/e,C=s+I*r;u.x=-S*Math.cos(C),u.y=E,u.z=S*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),x.push(I+g,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],E=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&f.push(M,_,S),(p!==n-1||c<Math.PI)&&f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ni=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new tt,f=new tt,m=new tt;for(let y=0;y<=n;y++){let x=o+y/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let p=(s+1)*y+x-1,v=(s+1)*(y-1)+x-1,M=(s+1)*(y-1)+x,_=(s+1)*y+x;c.push(p,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var mn=class i extends Ve{constructor(t=new ma(new tt(-1,-1,0),new tt(-1,1,0),new tt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new tt,c=new tt,l=new jt,h=new tt,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(f,2));function y(){for(let M=0;M<e;M++)x(M);x(r===!1?e:0),v(),p()}function x(M){h=t.getPointAt(M/e,h);let _=o.normals[M],E=o.binormals[M];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,T=Math.sin(g),I=-Math.cos(g);c.x=I*_.x+T*E.x,c.y=I*_.y+T*E.y,c.z=I*_.z+T*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),g=(s+1)*M+_,T=(s+1)*(M-1)+_;m.push(E,S,T),m.push(S,g,T)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ya=class extends Ve{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new tt,r=new tt;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let m=d,y=Math.min(a.count,d+f);m<y;m+=3)for(let x=0;x<3;x++){let p=a.getX(m+x),v=a.getX(m+(x+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,v),k0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),k0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ee(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function k0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(H0(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(H0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=Ur(i[e]);for(let s in n)t[s]=n[s]}return t}function H0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var Vs={clone:Ur,merge:Jn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yo=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends sr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ii=class extends bn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Kc=class extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jc=class extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function eo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case Zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,c=2*n-e;break;case Zh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),y=m*m,x=y*m,p=-d*x+2*d*y-d*m,v=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*m+1,M=(-1-f)*x+(1.5+f)*y+.5*m,_=f*x-f*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[l+E]+M*o[c+E]+_*o[u+E];return r}},tl=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},el=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends cr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),y=1-m;for(let x=0;x!==a;++x)r[x]=o[l+x]*y+o[c+x]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let y=o[l+m],x=o[c+m],p=f*d+m*2,v=u[p],M=u[p+1],_=t*d+m*2,E=h[_],S=h[_+1],g=Tm(n,e,v,E,s);r[m]=Bd(g,y,M,S,x)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Em(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(e,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ec(t.settings)&&(n.settings={inTangents:eo(t.settings.inTangents,Array),outTangents:eo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break;case qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Pc;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ec(this.settings)&&(G0(this.settings.inTangents,t),G0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ec(this.settings)&&(V0(this.settings.inTangents,t),V0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Le("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Le("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&pp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Le("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function G0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function V0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Hc;var lr=class extends Pi{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Qo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ma=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Pi{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Qo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new al,cl=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bs=class extends Mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new fe,W0=new tt,X0=new tt,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;W0.setFromMatrixPosition(t.matrixWorld),e.position.copy(W0),X0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(X0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===co||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tc=new tt,Ac=new ln,hs=new tt,ba=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tc,Ac,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Tc,Ac,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,hs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ir=new tt,q0=new jt,Y0=new jt,In=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,q0,Y0),e.subVectors(Y0,q0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qh=class extends Sa{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Pr=class extends Mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ii=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Sa{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},si=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wa=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ur=class extends oa{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var no=-90,io=1,So=class extends pi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(no,io,t,e);s.layers=this.layers,this.add(s);let r=new In(no,io,t,e);r.layers=this.layers,this.add(r);let o=new In(no,io,t,e);o.layers=this.layers,this.add(o);let a=new In(no,io,t,e);a.layers=this.layers,this.add(a);let c=new In(no,io,t,e);c.layers=this.layers,this.add(c);let l=new In(no,io,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ll=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ea=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Am.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Am(){this._document.hidden===!1&&this.reset()}var Cu="\\[\\]\\.:\\/",Rm=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",Cm="[^"+Cu.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Im=/(WCOD+)?/.source.replace("WCOD",Cm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Nm=new RegExp("^"+Pm+Im+Lm+Dm+"$"),Um=["material","materials","bones","map"],Rc=["__proto__","constructor","prototype"],eu=class{constructor(t,e,n){let s=n||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(t){let e=Nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rc.includes(n)||Rc.includes(e.objectIndex)||Rc.includes(s)||Rc.includes(r)){Le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Le("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=eu;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var $0=new fe,Ta=class{constructor(t,e,n=0,s=1/0){this.ray=new aa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($0),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(Z0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(Z0),n}};function Z0(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],t,e,!0)}}var Fu=class Fu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Fu.prototype.isMatrix2=!0;var iu=Fu;var J0=new tt,Cc=new tt,so=new tt,ro=new tt,Xh=new tt,Fm=new tt,Om=new tt,Ir=class{constructor(t=new tt,e=new tt){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){J0.subVectors(t,this.start),Cc.subVectors(this.end,this.start);let n=Cc.dot(Cc);if(n===0)return 0;let r=Cc.dot(J0)/n;return e&&(r=Be(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Fm,n=Om){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,h=t.end;so.subVectors(l,a),ro.subVectors(h,c),Xh.subVectors(a,c);let u=so.dot(so),d=ro.dot(ro),f=ro.dot(Xh);if(u<=s&&d<=s)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(u<=s)r=0,o=f/d,o=Be(o,0,1);else{let m=so.dot(Xh);if(d<=s)o=0,r=Be(-m/u,0,1);else{let y=so.dot(ro),x=u*d-y*y;x!==0?r=Be((y*f-m*d)/x,0,1):r=0,o=(y*r+f)/d,o<0?(o=0,r=Be(-m/u,0,1)):o>1&&(o=1,r=Be((y-m)/u,0,1))}}return e.copy(a).addScaledVector(so,r),n.copy(c).addScaledVector(ro,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Iu(i,t,e,n){let s=Bm(n);switch(e){case xu:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case pr:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case ns:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case wl:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case ka:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(i){switch(i){case xi:case fu:return{byteLength:1,components:1};case wo:case pu:case wn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case es:case dl:case oi:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vm(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let y=d[f],x=d[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let x=d[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,sg=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,pg=`vec3 transformedNormal = objectNormal;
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
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ug=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Hg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ix=`#if defined( USE_MORPHCOLORS )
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
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rx=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,Jx=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`uniform float scale;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,p1=`#define STANDARD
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
}`,m1=`#define TOON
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
}`,g1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:qm,alphamap_pars_fragment:Ym,alphatest_fragment:$m,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:Km,batching_pars_vertex:jm,batching_vertex:Qm,begin_vertex:tg,beginnormal_vertex:eg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:sg,clipping_planes_fragment:rg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:ag,clipping_planes_vertex:cg,color_fragment:lg,color_pars_fragment:hg,color_pars_vertex:ug,color_vertex:dg,common:fg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:xg,emissivemap_pars_fragment:_g,colorspace_fragment:vg,colorspace_pars_fragment:yg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:bg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ug,envmap_vertex:Eg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:Rg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ng,lights_toon_fragment:Fg,lights_toon_pars_fragment:Og,lights_phong_fragment:Bg,lights_phong_pars_fragment:zg,lights_physical_fragment:kg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Wg,lightprobes_pars_fragment:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Zg,map_fragment:Jg,map_pars_fragment:Kg,map_particle_fragment:jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:tx,metalnessmap_pars_fragment:ex,morphinstance_vertex:nx,morphcolor_vertex:ix,morphnormal_vertex:sx,morphtarget_pars_vertex:rx,morphtarget_vertex:ox,normal_fragment_begin:ax,normal_fragment_maps:cx,normal_pars_fragment:lx,normal_pars_vertex:hx,normal_vertex:ux,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:gx,opaque_fragment:xx,packing:_x,premultiplied_alpha_fragment:vx,project_vertex:yx,dithering_fragment:Mx,dithering_pars_fragment:Sx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Tx,shadowmap_vertex:Ax,shadowmask_pars_fragment:Rx,skinbase_vertex:Cx,skinning_pars_vertex:Px,skinning_vertex:Ix,skinnormal_vertex:Lx,specularmap_fragment:Dx,specularmap_pars_fragment:Nx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Fx,transmission_fragment:Ox,transmission_pars_fragment:Bx,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Hx,worldpos_vertex:Gx,background_vert:Vx,background_frag:Wx,backgroundCube_vert:Xx,backgroundCube_frag:qx,cube_vert:Yx,cube_frag:$x,depth_vert:Zx,depth_frag:Jx,distance_vert:Kx,distance_frag:jx,equirect_vert:Qx,equirect_frag:t1,linedashed_vert:e1,linedashed_frag:n1,meshbasic_vert:i1,meshbasic_frag:s1,meshlambert_vert:r1,meshlambert_frag:o1,meshmatcap_vert:a1,meshmatcap_frag:c1,meshnormal_vert:l1,meshnormal_frag:h1,meshphong_vert:u1,meshphong_frag:d1,meshphysical_vert:f1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:x1,points_frag:_1,shadow_vert:v1,shadow_frag:y1,sprite_vert:M1,sprite_frag:S1},Xa=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ri,blending:zs});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Dr&&(e.minFilter=ti),new So(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},th=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new So(1,10,null),this._boxMesh=new Ce(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ks||t.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eh(i,t,e){return new Xa(i,{minFilter:Dr,generateMipmaps:t,type:wn,colorSpace:ta,depthBuffer:e})}function To(i,t,e){return new nn({name:i,uniforms:t,vertexShader:Ue.cube_vert,fragmentShader:e,side:ri,blending:zs,depthTest:!1,depthWrite:!1})}function kd(i){return To(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(i){return To(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b1=256,Gd=256,w1=512,zu=class{constructor(t){this._cubeMapGenerator=new th(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ga(6/r),16),b1),a=Math.min(2*o,Gd),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=eh(o,!1,!1),n.texture.minFilter=ti);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=E1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ks||t.mapping===fr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Gd),w1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function E1(){return To("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},ai={basic:{uniforms:Jn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Jn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Jn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Jn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Jn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Jn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Jn([_e.points,_e.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Jn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Jn([_e.common,_e.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Jn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Jn([_e.sprite,_e.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:Jn([_e.common,_e.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:Jn([_e.lights,_e.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};ai.physical={uniforms:Jn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var jl={r:0,b:0,g:0},T1=new fe,lf=new Fe;lf.set(-1,0,0,0,1,0,0,0,1);function A1(i,t,e,n,s,r){let o=new ve(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let g=S.mapping;(g===ks||g===fr||g===Na||g===Ua)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(E):S=t.get(S)}return S}function x(E){let S=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let T=E.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new zu(i)),g.renderTarget=m.fromTexture(S,T,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(E){let S=!1,g=y(E);g===null?M(o,a):g&&g.isColor&&(M(g,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let g=y(S);g&&g.isCubeTexture?(l===void 0&&(l=new Ce(new Ai(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ur(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lf),l.material.toneMapped=We.getTransfer(g.colorSpace)!==en,(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ce(new Ln(2,2),new nn({name:"BackgroundMaterial",uniforms:Ur(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=We.getTransfer(g.colorSpace)!==en,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function M(E,S){E.getRGB(jl,Ru(i)),e.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,M(o,a)},render:p,addToRenderList:v,dispose:_}}function R1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,P,N,$,Z){let et=!1,L=u(F,$,N,P);r!==L&&(r=L,l(r.object)),et=f(F,$,N,Z),et&&m(F,$,N,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(F,P,N,$),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,P,N,$){let Z=$.wireframe===!0,et=n[P.id];et===void 0&&(et={},n[P.id]=et);let L=F.isInstancedMesh===!0?F.id:0,ct=et[L];ct===void 0&&(ct={},et[L]=ct);let q=ct[N.id];q===void 0&&(q={},ct[N.id]=q);let ot=q[Z];return ot===void 0&&(ot=d(c()),q[Z]=ot),ot}function d(F){let P=[],N=[],$=[];for(let Z=0;Z<e;Z++)P[Z]=0,N[Z]=0,$[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:$,object:F,attributes:{},index:null}}function f(F,P,N,$){let Z=r.attributes,et=P.attributes,L=0,ct=N.getAttributes();for(let q in ct)if(ct[q].location>=0){let At=Z[q],wt=et[q];if(wt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(wt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(wt=F.instanceColor)),At===void 0||At.attribute!==wt||wt&&At.data!==wt.data)return!0;L++}return r.attributesNum!==L||r.index!==$}function m(F,P,N,$){let Z={},et=P.attributes,L=0,ct=N.getAttributes();for(let q in ct)if(ct[q].location>=0){let At=et[q];At===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(At=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(At=F.instanceColor));let wt={};wt.attribute=At,At&&At.data&&(wt.data=At.data),Z[q]=wt,L++}r.attributes=Z,r.attributesNum=L,r.index=$}function y(){let F=r.newAttributes;for(let P=0,N=F.length;P<N;P++)F[P]=0}function x(F){p(F,0)}function p(F,P){let N=r.newAttributes,$=r.enabledAttributes,Z=r.attributeDivisors;N[F]=1,$[F]===0&&(i.enableVertexAttribArray(F),$[F]=1),Z[F]!==P&&(i.vertexAttribDivisor(F,P),Z[F]=P)}function v(){let F=r.newAttributes,P=r.enabledAttributes;for(let N=0,$=P.length;N<$;N++)P[N]!==F[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(F,P,N,$,Z,et,L){L===!0?i.vertexAttribIPointer(F,P,N,Z,et):i.vertexAttribPointer(F,P,N,$,Z,et)}function _(F,P,N,$){y();let Z=$.attributes,et=N.getAttributes(),L=P.defaultAttributeValues;for(let ct in et){let q=et[ct];if(q.location>=0){let ot=Z[ct];if(ot===void 0&&(ct==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),ct==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor)),ot!==void 0){let At=ot.normalized,wt=ot.itemSize,re=t.get(ot);if(re===void 0)continue;let dt=re.buffer,Gt=re.type,Zt=re.bytesPerElement,oe=Gt===i.INT||Gt===i.UNSIGNED_INT||ot.gpuType===dl;if(ot.isInterleavedBufferAttribute){let Kt=ot.data,Ht=Kt.isInterleavedBuffer===!0?Kt.stride:Kt.itemSize,St=ot.offset;if(Kt.isInstancedInterleavedBuffer||Kt.isInstancedBufferAttribute){for(let at=0;at<q.locationSize;at++)p(q.location+at,Kt.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let at=0;at<q.locationSize;at++)x(q.location+at);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let at=0;at<q.locationSize;at++)M(q.location+at,wt/q.locationSize,Gt,At,Ht*Zt,(St+wt/q.locationSize*at)*Zt,oe)}else{if(ot.isInstancedBufferAttribute){for(let Kt=0;Kt<q.locationSize;Kt++)p(q.location+Kt,ot.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Kt=0;Kt<q.locationSize;Kt++)x(q.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Kt=0;Kt<q.locationSize;Kt++)M(q.location+Kt,wt/q.locationSize,Gt,At,wt*Zt,wt/q.locationSize*Kt*Zt,oe)}}else if(L!==void 0){let At=L[ct];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(q.location,At);break;case 3:i.vertexAttrib3fv(q.location,At);break;case 4:i.vertexAttrib4fv(q.location,At);break;default:i.vertexAttrib1fv(q.location,At)}}}}v()}function E(){I();for(let F in n){let P=n[F];for(let N in P){let $=P[N];for(let Z in $){let et=$[Z];for(let L in et)h(et[L].object),delete et[L];delete $[Z]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let P=n[F.id];for(let N in P){let $=P[N];for(let Z in $){let et=$[Z];for(let L in et)h(et[L].object),delete et[L];delete $[Z]}}delete n[F.id]}function g(F){for(let P in n){let N=n[P];for(let $ in N){let Z=N[$];if(Z[F.id]===void 0)continue;let et=Z[F.id];for(let L in et)h(et[L].object),delete et[L];delete Z[F.id]}}}function T(F){for(let P in n){let N=n[P],$=F.isInstancedMesh===!0?F.id:0,Z=N[$];if(Z!==void 0){for(let et in Z){let L=Z[et];for(let ct in L)h(L[ct].object),delete L[ct];delete Z[et]}delete N[$],Object.keys(N).length===0&&delete n[P]}}}function I(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function C1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function P1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ns&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let T=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==xi&&g!==oi&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:S}}function I1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ji,a=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let v=r?0:n,M=v*4,_=p.clippingState||null;c.value=_,_=h(m,d,M,f);for(let E=0;E!==M;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=c.value,m!==!0||x===null){let p=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let M=0,_=f;M!==y;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(x,_),x[_+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Vd=256,L1=3,D1=20,hf=256,uf=16,N1=3,U1=new tt,F1=new ve,Li=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new th(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=U1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(F1));let x=new So(n,s,h);return x.position.copy(a),x.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vd,Ga(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===fr?this._setSize(t.image.length===0?Vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eh(t,!1,!1),n=Math.log2(t)-L1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O1(),this._integrationMaterial=B1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-N1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function O1(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function B1(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function z1(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D1}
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
	`)}function k1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Na||f===Ua)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Xa(m.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Na||f===Ua,y=f===ks||f===fr;if(m||y){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Li(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new Li(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,f){return f===Na?d.mapping=ks:f===Ua&&(d.mapping=fr),d}function c(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function H1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hi("WebGLRenderer: "+n+" extension not supported."),s}}}function G1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(m){let y=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let v=y!==null?y.count:x.count-1,M=x.count>=65535?go:mo,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let g=y.array;p=y.version;for(let T=0,I=0;T<v;T+=3){let C=g[T+0],F=g[T+1],P=g[T+2];E[I++]=C,E[I++]=F,E[I++]=F,E[I++]=P,E[I++]=P,E[I++]=C}}else{p=x.version;for(let g=0,T=0;g<v;g+=3){let I=g+0,C=g+1,F=g+2;E[T++]=I,E[T++]=C,E[T++]=C,E[T++]=F,E[T++]=F,E[T++]=I}}_.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,_)}function d(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function V1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let x=0;x<f;x++)y+=d[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function W1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X1(i,t,e){let n=new WeakMap,s=new tn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),g=new sa(S,_,E,u);g.type=oi,g.needsUpdate=!0;let T=M*4;for(let C=0;C<u;C++){let F=x[C],P=p[C],N=v[C],$=_*E*4*C;for(let Z=0;Z<F.count;Z++){let et=Z*T;f===!0&&(s.fromBufferAttribute(F,Z),S[$+et+0]=s.x,S[$+et+1]=s.y,S[$+et+2]=s.z,S[$+et+3]=0),m===!0&&(s.fromBufferAttribute(P,Z),S[$+et+4]=s.x,S[$+et+5]=s.y,S[$+et+6]=s.z,S[$+et+7]=0),y===!0&&(s.fromBufferAttribute(N,Z),S[$+et+8]=s.x,S[$+et+9]=s.y,S[$+et+10]=s.z,S[$+et+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new jt(_,E)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function q1(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Y1={[Ra]:"LINEAR_TONE_MAPPING",[Ca]:"REINHARD_TONE_MAPPING",[Pa]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[La]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[ts]:"CUSTOM_TONE_MAPPING"};function $1(i,t,e,n,s,r){let o=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ve;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let u=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ce(h,u),f=new Ii(-1,1,1,-1,0,1),m=null,y=null,x=!1,p,v=null,M=[],_=!1,E=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),c!==null&&c.setSize(S,g);for(let T=0;T<M.length;T++){let I=M[T];I.setSize&&I.setSize(S,g)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let g=o.width,T=o.height;M.length>0&&a===null&&(a=new pn(g,T,{type:wn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(g,T,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Us(g,T),r===!0&&(l.format=ms,l.type=Nr)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<M.length;C++){let F=M[C];F.setSize&&F.setSize(g,T),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,g){if(x||S.toneMapping===ps&&M.length===0)return!1;if(v=g,g!==null){let T=g.width,I=g.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return _===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=ps,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=p,x=!0;let g=performance.now(),T=(g-E)/1e3;E=g;let I=o,C=a;for(let F=0;F<M.length;F++){let P=M[F];P.enabled!==!1&&(P.render(S,C,I,T),P.needsSwap!==!1&&(I=C,C=C===a?c:a))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,u.defines={},We.getTransfer(m)===en&&(u.defines.SRGB_TRANSFER="");let F=Y1[y];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(d,f),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var df=new fi,ff=new Us(1,1),pf=new ha(1),mf=new sa,gf=new Wc,xf=new la,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),$d=new Float32Array(4);function Ao(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function On(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nh(i,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2fv(this.addr,t),Bn(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;i.uniform3fv(this.addr,t),Bn(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4fv(this.addr,t),Bn(e,t)}}function Q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),Bn(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Bn(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),Bn(e,n)}}function n_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2iv(this.addr,t),Bn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3iv(this.addr,t),Bn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4iv(this.addr,t),Bn(e,t)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2uiv(this.addr,t),Bn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3uiv(this.addr,t),Bn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4uiv(this.addr,t),Bn(e,t)}}function ih(i){return i.version===0&&(i.compareFunction=Mu,i.needsUpdate=!0),i}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ih(ff):r=df,e.setTexture2D(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ih(pf):r=xf,e.setTextureCube(t||r,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function p_(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return K1;case 35666:return j1;case 35674:return Q1;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(i,t){i.uniform1fv(this.addr,t)}function g_(i,t){let e=Ao(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=Ao(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){let e=Ao(t,this.size,4);i.uniform4fv(this.addr,e)}function v_(i,t){let e=Ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y_(i,t){let e=Ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M_(i,t){let e=Ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S_(i,t){i.uniform1iv(this.addr,t)}function b_(i,t){i.uniform2iv(this.addr,t)}function w_(i,t){i.uniform3iv(this.addr,t)}function E_(i,t){i.uniform4iv(this.addr,t)}function T_(i,t){i.uniform1uiv(this.addr,t)}function A_(i,t){i.uniform2uiv(this.addr,t)}function R_(i,t){i.uniform3uiv(this.addr,t)}function C_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ih(ff):o=df;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gf,r[o])}function L_(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ih(pf):o=xf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function D_(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mf,r[o])}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N_(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function U_(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zd(e,l===void 0?new ku(a,i,t):new Hu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Gu(a),Zd(e,u)),e=u}}}var Eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);U_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F_=37297,O_=0;function B_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kd=new Fe;function z_(i){We._getMatrix(Kd,We.workingColorSpace,i);let t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B_(i.getShaderSource(t),a)}else return r}function k_(i,t){let e=z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[Ra]:"Linear",[Ca]:"Reinhard",[Pa]:"Cineon",[Ia]:"ACESFilmic",[La]:"AgX",[Da]:"Neutral",[ts]:"Custom"};function G_(i,t){let e=H_[t];return e===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new tt;function V_(){We.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function X_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wa(i){return i!==""}function Qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(i){return i.replace(Y_,$_)}function $_(i,t){let e=Ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vu(e)}var Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(Z_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var K_={[Aa]:"SHADOWMAP_TYPE_PCF",[Vi]:"SHADOWMAP_TYPE_VSM"};function j_(i){return K_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q_={[fr]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[hu]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=j_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tv(e),u=nv(e),d=W_(e),f=X_(r),m=s.createProgram(),y,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wa).join(`
`),x.length>0&&(x+=`
`)):(y=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),x=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?Ue.tonemapping_pars_fragment:"",e.toneMapping!==ps?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=Vu(o),o=Qd(o,e),o=tf(o,e),a=Vu(a),a=Qd(a,e),a=tf(a,e),o=ef(o),a=ef(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=p+y+o,M=p+x+a,_=Jd(s,s.VERTEX_SHADER,v),E=Jd(s,s.FRAGMENT_SHADER,M);s.attachShader(m,_),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",$=F.trim(),Z=P.trim(),et=N.trim(),L=!0,ct=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let q=jd(s,_,"vertex"),ot=jd(s,E,"fragment");Le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+q+`
`+ot)}else $!==""?Ne("WebGLProgram: Program Info Log:",$):(Z===""||et==="")&&(ct=!1);ct&&(C.diagnostics={runnable:L,programLog:$,vertexShader:{log:Z,prefix:y},fragmentShader:{log:et,prefix:x}})}s.deleteShader(_),s.deleteShader(E),g=new Eo(s,m),T=q_(s,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,F_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var sv=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xu(t),e.set(t,n)),n}},Xu=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i){return i===pr||i===ka||i===Ha}function ov(i,t,e,n,s,r){let o=new fo,a=new Wu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,T,I,C,F,P){let N=C.fog,$=F.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=t.get(g.envMap||Z,et),ct=d[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&Ne("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,At=ot!==void 0?ot.length:0,wt=0;$.morphAttributes.position!==void 0&&(wt=1),$.morphAttributes.normal!==void 0&&(wt=2),$.morphAttributes.color!==void 0&&(wt=3);let re,dt,Gt,Zt;if(ct){let bt=ai[ct];re=bt.vertexShader,dt=bt.fragmentShader}else{re=g.vertexShader,dt=g.fragmentShader;let bt=a.getVertexShaderStage(g),ne=a.getFragmentShaderStage(g);a.update(g,bt,ne),Gt=bt.id,Zt=ne.id}let oe=i.getRenderTarget(),Kt=i.state.buffers.depth.getReversed(),Ht=F.isInstancedMesh===!0,St=F.isBatchedMesh===!0,at=!!g.map,Mt=!!g.matcap,Ft=!!L,mt=Ft&&L.isPMREMTexture===!0,Rt=!!g.aoMap,Tt=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,Dt=!!g.normalMap,ae=!!g.displacementMap,pe=!!g.emissiveMap,Se=!!g.metalnessMap,we=!!g.roughnessMap,De=g.anisotropy>0,O=g.clearcoat>0,Wt=g.diffuseRoughness>0,zt=g.dispersion>0,$t=g.retroreflectivity>0,Ct=g.iridescence>0,le=g.sheen>0,Yt=g.transmission>0,ce=De&&!!g.anisotropyMap,D=O&&!!g.clearcoatMap,A=O&&!!g.clearcoatNormalMap,_t=O&&!!g.clearcoatRoughnessMap,kt=Wt&&!!g.diffuseRoughnessMap,Pt=Ct&&!!g.iridescenceMap,Qt=Ct&&!!g.iridescenceThicknessMap,ee=le&&!!g.sheenColorMap,Lt=le&&!!g.sheenRoughnessMap,It=!!g.specularMap,te=!!g.specularColorMap,de=!!g.specularIntensityMap,K=Yt&&!!g.transmissionMap,U=Yt&&!!g.thicknessMap,B=!!g.gradientMap,j=!!g.alphaMap,nt=g.alphaTest>0,lt=!!g.alphaHash,pt=!!g.extensions,it=ps;g.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(it=i.toneMapping);let Xt=mt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Jt={shaderID:ct,shaderType:g.type,shaderName:g.name,vertexShader:re,fragmentShader:dt,defines:g.defines,customVertexShaderID:Gt,customFragmentShaderID:Zt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:St,batchingColor:St&&F._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&F.instanceColor!==null,instancingMorph:Ht&&F.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:at,matcap:Mt,envMap:Ft,envMapMode:Ft&&L.mapping,envMapPMREM:mt,envMapMaxLod:mt?Xt.length-1:null,envMapSize:mt?Xt[0].width:null,aoMap:Rt,lightMap:Tt,bumpMap:Vt,normalMap:Dt,displacementMap:ae,emissiveMap:pe,normalMapObjectSpace:Dt&&g.normalMapType===Sd,normalMapTangentSpace:Dt&&g.normalMapType===Zl,packedNormalMap:Dt&&g.normalMapType===Zl&&rv(g.normalMap.format),metalnessMap:Se,roughnessMap:we,anisotropy:De,anisotropyMap:ce,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:_t,diffuseRoughness:Wt,diffuseRoughnessMap:kt,dispersion:zt,retroreflection:$t,iridescence:Ct,iridescenceMap:Pt,iridescenceThicknessMap:Qt,sheen:le,sheenColorMap:ee,sheenRoughnessMap:Lt,specularMap:It,specularColorMap:te,specularIntensityMap:de,transmission:Yt,transmissionMap:K,thicknessMap:U,gradientMap:B,opaque:g.transparent===!1&&g.blending===bo&&g.alphaToCoverage===!1,alphaMap:j,alphaTest:nt,alphaHash:lt,combine:g.combine,mapUv:at&&f(g.map.channel),aoMapUv:Rt&&f(g.aoMap.channel),lightMapUv:Tt&&f(g.lightMap.channel),bumpMapUv:Vt&&f(g.bumpMap.channel),normalMapUv:Dt&&f(g.normalMap.channel),displacementMapUv:ae&&f(g.displacementMap.channel),emissiveMapUv:pe&&f(g.emissiveMap.channel),metalnessMapUv:Se&&f(g.metalnessMap.channel),roughnessMapUv:we&&f(g.roughnessMap.channel),anisotropyMapUv:ce&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:kt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Pt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&f(g.sheenRoughnessMap.channel),specularMapUv:It&&f(g.specularMap.channel),specularColorMapUv:te&&f(g.specularColorMap.channel),specularIntensityMapUv:de&&f(g.specularIntensityMap.channel),transmissionMapUv:K&&f(g.transmissionMap.channel),thicknessMapUv:U&&f(g.thicknessMap.channel),alphaMapUv:j&&f(g.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Dt||De),vertexNormals:!!$.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(at||j),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||$.attributes.normal===void 0&&Dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Kt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:wt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:at&&g.map.isVideoTexture===!0&&We.getTransfer(g.map.colorSpace)===en,decodeVideoTextureEmissive:pe&&g.emissiveMap.isVideoTexture===!0&&We.getTransfer(g.emissiveMap.colorSpace)===en,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ze,flipSided:g.side===ri,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:pt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&g.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function y(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)T.push(I),T.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(x(T,g),p(T,g)),T.push(g.customProgramCacheKey),T.join()}function x(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let T=d[g.type],I;if(T){let C=ai[T];I=Vs.clone(C.uniforms)}else I=g.uniforms;return I}function M(g,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new iv(i,T,g,s),l.push(I),h.set(T,I)),I}function _(g){if(--g.usedTimes===0){let T=l.indexOf(g);l[T]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:S}}function av(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,x,p){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:x,group:p},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=x,v.group=p),t++,v}function c(d,f,m,y,x,p,v){v.reversedDepth===!0&&(x=-x);let M=a(d,f,m,y,x,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function l(d,f,m,y,x,p){let v=a(d,f,m,y,x,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||cv),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new ve};break;case"SpotLight":e={position:new tt,direction:new tt,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){let t=new hv,e=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new fe,o=new fe;function a(l){let h=0,u=0,d=0,f=0,m=0,y=0,x=0,p=0,v=0,M=0,_=0,E=0,S=0,g=0,T=0,I=0;l.sort(fv);for(let F=0,P=l.length;F<P;F++){let N=l[F],$=N.color,Z=N.intensity,et=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===pr?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=$.r*Z,u+=$.g*Z,d+=$.b*Z;else if(N.isSunLight){let ct=t.get(N);if(ct.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ot=e.get(N);ot.shadowIntensity=q.intensity,ot.shadowBias=q.bias,ot.shadowNormalBias=q.normalBias,ot.shadowRadius=q.radius,ot.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=ot,n.sunShadowMap[m]=L;let At=q.getViewportCount();for(let wt=0;wt<At;wt++)n.sunShadowMatrix[y+wt]=q.getMatrix(wt),n.sunShadowCascade[y+wt]=q._cascadeData[wt];y+=At,m++}n.sun[f]=ct,f++}else if(N.isDirectionalLight){let ct=t.get(N);if(ct.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ot=e.get(N);ot.shadowIntensity=q.intensity,ot.shadowBias=q.bias,ot.shadowNormalBias=q.normalBias,ot.shadowRadius=q.radius,ot.shadowMapSize=q.mapSize,n.directionalShadow[x]=ot,n.directionalShadowMap[x]=L,n.directionalShadowMatrix[x]=N.shadow.matrix,E++}n.directional[x]=ct,x++}else if(N.isSpotLight){let ct=t.get(N);ct.position.setFromMatrixPosition(N.matrixWorld),ct.color.copy($).multiplyScalar(Z),ct.distance=et,ct.coneCos=Math.cos(N.angle),ct.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ct.decay=N.decay,n.spot[v]=ct;let q=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,q.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=q.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=q.intensity,ot.shadowBias=q.bias,ot.shadowNormalBias=q.normalBias,ot.shadowRadius=q.radius,ot.shadowMapSize=q.mapSize,n.spotShadow[v]=ot,n.spotShadowMap[v]=L,g++}v++}else if(N.isRectAreaLight){let ct=t.get(N);ct.color.copy($).multiplyScalar(Z),ct.halfWidth.set(N.width*.5,0,0),ct.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=ct,M++}else if(N.isPointLight){let ct=t.get(N);if(ct.color.copy(N.color).multiplyScalar(N.intensity),ct.distance=N.distance,ct.decay=N.decay,N.castShadow){let q=N.shadow,ot=e.get(N);ot.shadowIntensity=q.intensity,ot.shadowBias=q.bias,ot.shadowNormalBias=q.normalBias,ot.shadowRadius=q.radius,ot.shadowMapSize=q.mapSize,ot.shadowCameraNear=q.camera.near,ot.shadowCameraFar=q.camera.far,n.pointShadow[p]=ot,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=ct,p++}else if(N.isHemisphereLight){let ct=t.get(N);ct.skyColor.copy(N.color).multiplyScalar(Z),ct.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[_]=ct,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==x||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==g||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=x,n.spot.length=v,n.rectArea.length=M,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=x,C.pointLength=p,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=g,C.numSpotMaps=T,n.version=dv++)}function c(l,h){let u=0,d=0,f=0,m=0,y=0,x=0,p=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function of(i){let t=new pv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function mv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new of(i),t.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_v=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],vv=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],af=new fe,Va=new tt,Bu=new tt;function yv(i,t,e){let n=new or,s=new jt,r=new jt,o=new tn,a=new Kc,c=new jc,l={},h=e.maxTextureSize,u={[dr]:ri,[ri]:dr,[ze]:ze},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ve;m.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let p=this.type;this.render=function(S,g,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Q0&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),P=i.state;P.setBlending(zs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==this.type;N&&g.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(Z=>Z.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,Z=S.length;$<Z;$++){let et=S[$],L=et.shadow;if(L===void 0){Ne("WebGLShadowMap:",et,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let ct=L.getFrameExtents();s.multiply(ct),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,L.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=q,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Vi){if(et.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new pn(s.x,s.y,{format:pr,type:wn,minFilter:ti,magFilter:ti,generateMipmaps:!1}),L.map.texture.name=et.name+".shadowMap",L.map.depthTexture=new Us(s.x,s.y,oi),L.map.depthTexture.name=et.name+".shadowMapDepth",L.map.depthTexture.format=ds,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn}else et.isPointLight?(L.map=new Xa(s.x),L.map.depthTexture=new ha(s.x,es)):(L.map=new pn(s.x,s.y),L.map.depthTexture=new Us(s.x,s.y,es)),L.map.depthTexture.name=et.name+".shadowMap",L.map.depthTexture.format=ds,this.type===Aa?(L.map.depthTexture.compareFunction=q?yu:vu,L.map.depthTexture.minFilter=ti,L.map.depthTexture.magFilter=ti):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let ot=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();et.isPointLight!==!0&&L.updateMatrices(et,T);let At=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:T.layers;for(let wt=0;wt<ot;wt++){let re=L.getCamera(wt);if(et.isPointLight){let dt=L.camera,Gt=L.matrix,Zt=et.distance||dt.far;Zt!==dt.far&&(dt.far=Zt,dt.updateProjectionMatrix()),Va.setFromMatrixPosition(et.matrixWorld),dt.position.copy(Va),Bu.copy(dt.position),Bu.add(_v[wt]),dt.up.copy(vv[wt]),dt.lookAt(Bu),dt.updateMatrixWorld(),Gt.makeTranslation(-Va.x,-Va.y,-Va.z),af.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),L._frustum.setFromProjectionMatrix(af,dt.coordinateSystem,dt.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(L.map),i.clear());let dt=L.getViewport(wt);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),P.viewport(o)}n=L.getFrustum(wt),_(g,T,re,et,At,this.type)}L.isPointLightShadow!==!0&&this.type===Vi&&v(L,T),L.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(I,C,F)};function v(S,g){let T=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:pr,type:wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,T,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,T,f,y,null)}function M(S,g,T,I){let C=null,F=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=T.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=C.uuid,N=g.uuid,$=l[P];$===void 0&&($={},l[P]=$);let Z=$[N];Z===void 0&&(Z=C.clone(),$[N]=Z,g.addEventListener("dispose",E)),C=Z}if(C.visible=g.visible,C.wireframe=g.wireframe,I===Vi?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=T}return C}function _(S,g,T,I,C,F){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Vi)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let $=t.update(S),Z=S.material;if(Array.isArray(Z)){let et=$.groups;for(let L=0,ct=et.length;L<ct;L++){let q=et[L],ot=Z[q.materialIndex];if(ot&&ot.visible){let At=M(S,ot,I,F);S.onBeforeShadow(i,S,g,T,$,At,q),i.renderBufferDirect(T,null,$,At,S,q),S.onAfterShadow(i,S,g,T,$,At,q)}}}else if(Z.visible){let et=M(S,Z,I,F);S.onBeforeShadow(i,S,g,T,$,et,null),i.renderBufferDirect(T,null,$,et,S,null),S.onAfterShadow(i,S,g,T,$,et,null)}}let N=S.children;for(let $=0,Z=N.length;$<Z;$++)_(N[$],g,T,I,C,F)}function E(S){S.target.removeEventListener("dispose",E);for(let T in l){let I=l[T],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Mv(i,t){function e(){let K=!1,U=new tn,B=null,j=new tn(0,0,0,0);return{setMask:function(nt){B!==nt&&!K&&(i.colorMask(nt,nt,nt,nt),B=nt)},setLocked:function(nt){K=nt},setClear:function(nt,lt,pt,it,Xt){Xt===!0&&(nt*=it,lt*=it,pt*=it),U.set(nt,lt,pt,it),j.equals(U)===!1&&(i.clearColor(nt,lt,pt,it),j.copy(U))},reset:function(){K=!1,B=null,j.set(-1,0,0,0)}}}function n(){let K=!1,U=!1,B=null,j=null,nt=null;return{setReversed:function(lt){if(U!==lt){let pt=t.get("EXT_clip_control");lt?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),U=lt;let it=nt;nt=null,this.setClear(it)}},getReversed:function(){return U},setTest:function(lt){lt?Kt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(lt){B!==lt&&!K&&(i.depthMask(lt),B=lt)},setFunc:function(lt){if(U&&(lt=Ld[lt]),j!==lt){switch(lt){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case Uc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=lt}},setLocked:function(lt){K=lt},setClear:function(lt){nt!==lt&&(nt=lt,U&&(lt=1-lt),i.clearDepth(lt))},reset:function(){K=!1,B=null,j=null,nt=null,U=!1}}}function s(){let K=!1,U=null,B=null,j=null,nt=null,lt=null,pt=null,it=null,Xt=null;return{setTest:function(Jt){K||(Jt?Kt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Jt){U!==Jt&&!K&&(i.stencilMask(Jt),U=Jt)},setFunc:function(Jt,bt,ne){(B!==Jt||j!==bt||nt!==ne)&&(i.stencilFunc(Jt,bt,ne),B=Jt,j=bt,nt=ne)},setOp:function(Jt,bt,ne){(lt!==Jt||pt!==bt||it!==ne)&&(i.stencilOp(Jt,bt,ne),lt=Jt,pt=bt,it=ne)},setLocked:function(Jt){K=Jt},setClear:function(Jt){Xt!==Jt&&(i.clearStencil(Jt),Xt=Jt)},reset:function(){K=!1,U=null,B=null,j=null,nt=null,lt=null,pt=null,it=null,Xt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,x=!1,p=null,v=null,M=null,_=null,E=null,S=null,g=null,T=new ve(0,0,0),I=0,C=!1,F=null,P=null,N=null,$=null,Z=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,ct=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(q)[1]),L=ct>=1):q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),L=ct>=2);let ot=null,At={},wt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),dt=new tn().fromArray(wt),Gt=new tn().fromArray(re);function Zt(K,U,B,j){let nt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(K,lt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<B;pt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(U+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return lt}let oe={};oe[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Kt(i.DEPTH_TEST),o.setFunc(ao),Dt(!1),ae(su),Kt(i.CULL_FACE),Tt(zs);function Kt(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Ht(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function St(K,U){return K===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===U&&d[i.READ_FRAMEBUFFER]===U?!1:(i.bindFramebuffer(i.FRAMEBUFFER,U),d[i.DRAW_FRAMEBUFFER]=U,d[i.READ_FRAMEBUFFER]=U,!0):d[K]===U?!1:(i.bindFramebuffer(K,U),d[K]=U,!0)}function at(K){return K===i.FRAMEBUFFER&&(K=i.DRAW_FRAMEBUFFER),d[K]||null}function Mt(K,U){let B=m,j=!1;if(K){B=f.get(U),B===void 0&&(B=[],f.set(U,B));let nt=K.textures;if(B.length!==nt.length||B[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,pt=nt.length;lt<pt;lt++)B[lt]=i.COLOR_ATTACHMENT0+lt;B.length=nt.length,j=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,j=!0);j&&i.drawBuffers(B)}function Ft(K){return y!==K?(i.useProgram(K),y=K,!0):!1}let mt={[Lr]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};mt[id]=i.MIN,mt[sd]=i.MAX;let Rt={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[ld]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(K,U,B,j,nt,lt,pt,it,Xt,Jt){if(K===zs){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(Kt(i.BLEND),x=!0),K!==td){if(K!==p||Jt!==C){if((v!==Lr||E!==Lr)&&(i.blendEquation(i.FUNC_ADD),v=Lr,E=Lr),Jt)switch(K){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Le("WebGLState: Invalid blending: ",K);break}else switch(K){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",K);break}M=null,_=null,S=null,g=null,T.set(0,0,0),I=0,p=K,C=Jt}return}nt=nt||U,lt=lt||B,pt=pt||j,(U!==v||nt!==E)&&(i.blendEquationSeparate(mt[U],mt[nt]),v=U,E=nt),(B!==M||j!==_||lt!==S||pt!==g)&&(i.blendFuncSeparate(Rt[B],Rt[j],Rt[lt],Rt[pt]),M=B,_=j,S=lt,g=pt),(it.equals(T)===!1||Xt!==I)&&(i.blendColor(it.r,it.g,it.b,Xt),T.copy(it),I=Xt),p=K,C=!1}function Vt(K,U){K.side===ze?Ht(i.CULL_FACE):Kt(i.CULL_FACE);let B=K.side===ri;U&&(B=!B),Dt(B),K.blending===bo&&K.transparent===!1?Tt(zs):Tt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let j=K.stencilWrite;a.setTest(j),j&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Se(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Kt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(K){F!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),F=K)}function ae(K){K!==K0?(Kt(i.CULL_FACE),K!==P&&(K===su?i.cullFace(i.BACK):K===j0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),P=K}function pe(K){K!==N&&(L&&i.lineWidth(K),N=K)}function Se(K,U,B){K?(Kt(i.POLYGON_OFFSET_FILL),($!==U||Z!==B)&&($=U,Z=B,o.getReversed()&&(U=-U,B=-B),i.polygonOffset(U,B))):Ht(i.POLYGON_OFFSET_FILL)}function we(K){K?Kt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function De(K){K===void 0&&(K=i.TEXTURE0+et-1),ot!==K&&(i.activeTexture(K),ot=K)}function O(K,U,B){B===void 0&&(ot===null?B=i.TEXTURE0+et-1:B=ot);let j=At[B];j===void 0&&(j={type:void 0,texture:void 0},At[B]=j),(j.type!==K||j.texture!==U)&&(ot!==B&&(i.activeTexture(B),ot=B),i.bindTexture(K,U||oe[K]),j.type=K,j.texture=U)}function Wt(){let K=At[ot];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(K){Le("WebGLState:",K)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(K){Le("WebGLState:",K)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(K){Le("WebGLState:",K)}}function le(){try{i.texSubImage3D(...arguments)}catch(K){Le("WebGLState:",K)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Le("WebGLState:",K)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Le("WebGLState:",K)}}function D(){try{i.texStorage2D(...arguments)}catch(K){Le("WebGLState:",K)}}function A(){try{i.texStorage3D(...arguments)}catch(K){Le("WebGLState:",K)}}function _t(){try{i.texImage2D(...arguments)}catch(K){Le("WebGLState:",K)}}function kt(){try{i.texImage3D(...arguments)}catch(K){Le("WebGLState:",K)}}function Pt(K){return u[K]!==void 0?u[K]:i.getParameter(K)}function Qt(K,U){u[K]!==U&&(i.pixelStorei(K,U),u[K]=U)}function ee(K){dt.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),dt.copy(K))}function Lt(K){Gt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Gt.copy(K))}function It(K,U){let B=l.get(U);B===void 0&&(B=new WeakMap,l.set(U,B));let j=B.get(K);j===void 0&&(j=i.getUniformBlockIndex(U,K.name),i.uniformBlockBinding(U,j,j),B.set(K,j))}function te(K,U,B){let nt=l.get(U).get(K);c[nt]!==B&&(i.bindBufferBase(i.UNIFORM_BUFFER,nt,B),c[nt]=B)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ot=null,At={},d={},c={},f=new WeakMap,m=[],y=null,x=!1,p=null,v=null,M=null,_=null,E=null,S=null,g=null,T=new ve(0,0,0),I=0,C=!1,F=null,P=null,N=null,$=null,Z=null,dt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Kt,disable:Ht,bindFramebuffer:St,getBoundFramebuffer:at,drawBuffers:Mt,useProgram:Ft,setBlending:Tt,setMaterial:Vt,setFlipSided:Dt,setCullFace:ae,setLineWidth:pe,setPolygonOffset:Se,setScissorTest:we,activeTexture:De,bindTexture:O,unbindTexture:Wt,compressedTexImage2D:zt,compressedTexImage3D:$t,texImage2D:_t,texImage3D:kt,pixelStorei:Qt,getParameter:Pt,updateUBOMapping:It,uniformBlockBinding:te,texStorage2D:D,texStorage3D:A,texSubImage2D:Ct,texSubImage3D:le,compressedTexSubImage2D:Yt,compressedTexSubImage3D:ce,scissor:ee,viewport:Lt,reset:de}}function Sv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(D=>m.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return x?new OffscreenCanvas(D,A):na("canvas")}function v(D,A,_t){let kt=1,Pt=ce(D);if((Pt.width>_t||Pt.height>_t)&&(kt=_t/Math.max(Pt.width,Pt.height)),kt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Qt=Math.floor(kt*Pt.width),ee=Math.floor(kt*Pt.height);d===void 0&&(d=p(Qt,ee));let Lt=A?p(Qt,ee):d;return Lt.width=Qt,Lt.height=ee,Lt.getContext("2d").drawImage(D,0,0,Qt,ee),Ne("WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Qt+"x"+ee+")."),Lt}else return"data"in D&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),D;return D}function M(D){return D.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,A,_t,kt,Pt,Qt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ee;kt&&(ee=t.get("EXT_texture_norm16"),ee||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Lt=A;if(A===i.RED&&(_t===i.FLOAT&&(Lt=i.R32F),_t===i.HALF_FLOAT&&(Lt=i.R16F),_t===i.UNSIGNED_BYTE&&(Lt=i.R8),_t===i.UNSIGNED_SHORT&&ee&&(Lt=ee.R16_EXT),_t===i.SHORT&&ee&&(Lt=ee.R16_SNORM_EXT)),A===i.RED_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Lt=i.R8UI),_t===i.UNSIGNED_SHORT&&(Lt=i.R16UI),_t===i.UNSIGNED_INT&&(Lt=i.R32UI),_t===i.BYTE&&(Lt=i.R8I),_t===i.SHORT&&(Lt=i.R16I),_t===i.INT&&(Lt=i.R32I)),A===i.RG&&(_t===i.FLOAT&&(Lt=i.RG32F),_t===i.HALF_FLOAT&&(Lt=i.RG16F),_t===i.UNSIGNED_BYTE&&(Lt=i.RG8),_t===i.UNSIGNED_SHORT&&ee&&(Lt=ee.RG16_EXT),_t===i.SHORT&&ee&&(Lt=ee.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Lt=i.RG8UI),_t===i.UNSIGNED_SHORT&&(Lt=i.RG16UI),_t===i.UNSIGNED_INT&&(Lt=i.RG32UI),_t===i.BYTE&&(Lt=i.RG8I),_t===i.SHORT&&(Lt=i.RG16I),_t===i.INT&&(Lt=i.RG32I)),A===i.RGB_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Lt=i.RGB8UI),_t===i.UNSIGNED_SHORT&&(Lt=i.RGB16UI),_t===i.UNSIGNED_INT&&(Lt=i.RGB32UI),_t===i.BYTE&&(Lt=i.RGB8I),_t===i.SHORT&&(Lt=i.RGB16I),_t===i.INT&&(Lt=i.RGB32I)),A===i.RGBA_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Lt=i.RGBA8UI),_t===i.UNSIGNED_SHORT&&(Lt=i.RGBA16UI),_t===i.UNSIGNED_INT&&(Lt=i.RGBA32UI),_t===i.BYTE&&(Lt=i.RGBA8I),_t===i.SHORT&&(Lt=i.RGBA16I),_t===i.INT&&(Lt=i.RGBA32I)),A===i.RGB&&(_t===i.UNSIGNED_SHORT&&ee&&(Lt=ee.RGB16_EXT),_t===i.SHORT&&ee&&(Lt=ee.RGB16_SNORM_EXT),_t===i.UNSIGNED_INT_5_9_9_9_REV&&(Lt=i.RGB9_E5),_t===i.UNSIGNED_INT_10F_11F_11F_REV&&(Lt=i.R11F_G11F_B10F)),A===i.RGBA){let It=Qt?ea:We.getTransfer(Pt);_t===i.FLOAT&&(Lt=i.RGBA32F),_t===i.HALF_FLOAT&&(Lt=i.RGBA16F),_t===i.UNSIGNED_BYTE&&(Lt=It===en?i.SRGB8_ALPHA8:i.RGBA8),_t===i.UNSIGNED_SHORT&&ee&&(Lt=ee.RGBA16_EXT),_t===i.SHORT&&ee&&(Lt=ee.RGBA16_SNORM_EXT),_t===i.UNSIGNED_SHORT_4_4_4_4&&(Lt=i.RGBA4),_t===i.UNSIGNED_SHORT_5_5_5_1&&(Lt=i.RGB5_A1)}return(Lt===i.R16F||Lt===i.R32F||Lt===i.RG16F||Lt===i.RG32F||Lt===i.RGBA16F||Lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Lt}function g(D,A){let _t;return D?A===null||A===es||A===Nr?_t=i.DEPTH24_STENCIL8:A===oi?_t=i.DEPTH32F_STENCIL8:A===wo&&(_t=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===es||A===Nr?_t=i.DEPTH_COMPONENT24:A===oi?_t=i.DEPTH_COMPONENT32F:A===wo&&(_t=i.DEPTH_COMPONENT16),_t}function T(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==ti?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function I(D){let A=new WeakRef(D);n.get(D).__ref=A,m.add(A),y.register(D,A,A)}function C(D){let A=n.get(D).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function F(D){N(D.target)}function P(D){$(D.target)}function N(D){D.removeEventListener("dispose",F),C(D),et(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function $(D){D.removeEventListener("dispose",P),C(D),ct(D)}function Z(){for(let D of m){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?$(A):N(A))}m.clear(),u.clear()}function et(D){let A=n.get(D);if(A.__webglInit===void 0)return;let _t=D.source,kt=f.get(_t);if(kt){let Pt=kt[A.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&L(D),Object.keys(kt).length===0&&f.delete(_t)}n.remove(D)}function L(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let _t=D.source,kt=f.get(_t);delete kt[A.__cacheKey],o.memory.textures--}function ct(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let _t=D.depthTexture;if(_t&&_t.renderTarget===D&&N(_t),D.isWebGLCubeRenderTarget)for(let Pt=0;Pt<6;Pt++){if(Array.isArray(A.__webglFramebuffer[Pt]))for(let Qt=0;Qt<A.__webglFramebuffer[Pt].length;Qt++)i.deleteFramebuffer(A.__webglFramebuffer[Pt][Qt]);else i.deleteFramebuffer(A.__webglFramebuffer[Pt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Pt])}else{if(Array.isArray(A.__webglFramebuffer))for(let Pt=0;Pt<A.__webglFramebuffer.length;Pt++)i.deleteFramebuffer(A.__webglFramebuffer[Pt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Pt=0;Pt<A.__webglColorRenderbuffer.length;Pt++)A.__webglColorRenderbuffer[Pt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Pt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let kt=D.textures;for(let Pt=0,Qt=kt.length;Pt<Qt;Pt++){let ee=n.get(kt[Pt]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(kt[Pt])}n.remove(D)}let q=0;function ot(){q=0}function At(){return q}function wt(D){q=D}function re(){let D=q;return D>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,D}function dt(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function Gt(D,A){let _t=n.get(D);if(D.isVideoTexture&&le(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&_t.__version!==D.version){let kt=D.image;if(kt===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(kt.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(_t,D,A);return}}else D.isExternalTexture&&(_t.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture,i.TEXTURE0+A)}function Zt(D,A){let _t=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&_t.__version!==D.version){Tt(_t,D,A);return}else D.isExternalTexture&&(_t.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,_t.__webglTexture,i.TEXTURE0+A)}function oe(D,A){let _t=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&_t.__version!==D.version){Tt(_t,D,A);return}e.bindTexture(i.TEXTURE_3D,_t.__webglTexture,i.TEXTURE0+A)}function Kt(D,A){let _t=n.get(D);if(D.version>0&&_t.__version!==D.version){Vt(_t,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture,i.TEXTURE0+A)}let Ht={[zc]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[kc]:i.MIRRORED_REPEAT},St={[Mn]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[du]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[yd]:i.LINEAR_MIPMAP_NEAREST,[Dr]:i.LINEAR_MIPMAP_LINEAR},at={[wd]:i.NEVER,[Mu]:i.ALWAYS,[Ed]:i.LESS,[vu]:i.LEQUAL,[Td]:i.EQUAL,[yu]:i.GEQUAL,[Ad]:i.GREATER,[Rd]:i.NOTEQUAL};function Mt(D,A){let _t=A.magFilter,kt=A.minFilter;if(A.type===oi&&A.format!==ds&&A.format!==ms&&t.has("OES_texture_float_linear")===!1&&((_t!==Mn||kt!==Mn&&kt!==ul)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),_t=Mn,kt=kt!==Mn&&kt!==ti&&A.mipmaps.length>0?ul:Mn),i.texParameteri(D,i.TEXTURE_WRAP_S,Ht[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ht[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ht[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,St[_t]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,St[kt]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,at[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==du&&A.minFilter!==Dr||A.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ft(D,A){let _t=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",F),I(A));let kt=A.source,Pt=f.get(kt);Pt===void 0&&(Pt={},f.set(kt,Pt));let Qt=dt(A);if(Qt!==D.__cacheKey){Pt[Qt]===void 0&&(Pt[Qt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,_t=!0),Pt[Qt].usedTimes++;let ee=Pt[D.__cacheKey];ee!==void 0&&(Pt[D.__cacheKey].usedTimes--,ee.usedTimes===0&&L(A)),D.__cacheKey=Qt,D.__webglTexture=Pt[Qt].texture}return _t}function mt(D,A,_t){return Math.floor(Math.floor(D/_t)/A)}function Rt(D,A,_t,kt){let Qt=D.updateRanges;if(Qt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,_t,kt,A.data);else{Qt.sort((de,K)=>de.start-K.start);let ee=0;for(let de=1;de<Qt.length;de++){let K=Qt[ee],U=Qt[de],B=K.start+K.count,j=mt(U.start,A.width,4),nt=mt(K.start,A.width,4);U.start<=B+1&&j===nt&&mt(U.start+U.count-1,A.width,4)===j?K.count=Math.max(K.count,U.start+U.count-K.start):(++ee,Qt[ee]=U)}Qt.length=ee+1;let Lt=e.getParameter(i.UNPACK_ROW_LENGTH),It=e.getParameter(i.UNPACK_SKIP_PIXELS),te=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let de=0,K=Qt.length;de<K;de++){let U=Qt[de],B=Math.floor(U.start/4),j=Math.ceil(U.count/4),nt=B%A.width,lt=Math.floor(B/A.width),pt=j,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(i.TEXTURE_2D,0,nt,lt,pt,it,_t,kt,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function Tt(D,A,_t){let kt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(kt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(kt=i.TEXTURE_3D);let Pt=Ft(D,A),Qt=A.source;e.bindTexture(kt,D.__webglTexture,i.TEXTURE0+_t);let ee=n.get(Qt);if(Qt.version!==ee.__version||Pt===!0){if(e.activeTexture(i.TEXTURE0+_t),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let it=We.getPrimaries(We.workingColorSpace),Xt=A.colorSpace===Hs?null:We.getPrimaries(A.colorSpace),Jt=A.colorSpace===Hs||it===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let It=v(A.image,!1,s.maxTextureSize);It=Yt(A,It);let te=r.convert(A.format,A.colorSpace),de=r.convert(A.type),K=S(A.internalFormat,te,de,A.normalized,A.colorSpace,A.isVideoTexture);Mt(kt,A);let U,B=A.mipmaps,j=A.isVideoTexture!==!0,nt=ee.__version===void 0||Pt===!0,lt=Qt.dataReady,pt=T(A,It);if(A.isDepthTexture)K=g(A.format===ms,A.type),nt&&(j?e.texStorage2D(i.TEXTURE_2D,1,K,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,K,It.width,It.height,0,te,de,null));else if(A.isDataTexture)if(B.length>0){j&&nt&&e.texStorage2D(i.TEXTURE_2D,pt,K,B[0].width,B[0].height);for(let it=0,Xt=B.length;it<Xt;it++)U=B[it],j?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,U.width,U.height,te,de,U.data):e.texImage2D(i.TEXTURE_2D,it,K,U.width,U.height,0,te,de,U.data);A.generateMipmaps=!1}else j?(nt&&e.texStorage2D(i.TEXTURE_2D,pt,K,It.width,It.height),lt&&Rt(A,It,te,de)):e.texImage2D(i.TEXTURE_2D,0,K,It.width,It.height,0,te,de,It.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){j&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,K,B[0].width,B[0].height,It.depth);for(let it=0,Xt=B.length;it<Xt;it++)if(U=B[it],A.format!==ns)if(te!==null)if(j){if(lt)if(A.layerUpdates.size>0){let Jt=Iu(U.width,U.height,A.format,A.type);for(let bt of A.layerUpdates){let ne=U.data.subarray(bt*Jt/U.data.BYTES_PER_ELEMENT,(bt+1)*Jt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,bt,U.width,U.height,1,te,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,U.width,U.height,It.depth,te,U.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,K,U.width,U.height,It.depth,0,U.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,U.width,U.height,It.depth,te,de,U.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,K,U.width,U.height,It.depth,0,te,de,U.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{j&&nt&&e.texStorage2D(i.TEXTURE_2D,pt,K,B[0].width,B[0].height);for(let it=0,Xt=B.length;it<Xt;it++)U=B[it],A.format!==ns?te!==null?j?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,U.width,U.height,te,U.data):e.compressedTexImage2D(i.TEXTURE_2D,it,K,U.width,U.height,0,U.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,U.width,U.height,te,de,U.data):e.texImage2D(i.TEXTURE_2D,it,K,U.width,U.height,0,te,de,U.data)}else if(A.isDataArrayTexture)if(j){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,K,It.width,It.height,It.depth),lt)if(A.layerUpdates.size>0){let it=Iu(It.width,It.height,A.format,A.type);for(let Xt of A.layerUpdates){let Jt=It.data.subarray(Xt*it/It.data.BYTES_PER_ELEMENT,(Xt+1)*it/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,It.width,It.height,1,te,de,Jt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,te,de,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,It.width,It.height,It.depth,0,te,de,It.data);else if(A.isData3DTexture)j?(nt&&e.texStorage3D(i.TEXTURE_3D,pt,K,It.width,It.height,It.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,te,de,It.data)):e.texImage3D(i.TEXTURE_3D,0,K,It.width,It.height,It.depth,0,te,de,It.data);else if(A.isFramebufferTexture){if(nt)if(j)e.texStorage2D(i.TEXTURE_2D,pt,K,It.width,It.height);else{let it=It.width,Xt=It.height;for(let Jt=0;Jt<pt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,K,it,Xt,0,te,de,null),it>>=1,Xt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),It.hasAttribute("drawable")||It.setAttribute("drawable",""),It.parentNode!==it){it.appendChild(It),u.add(A),it.onpaint=ne=>{let G=ne.changedElements;for(let W of u)G.includes(W.image)&&(W.needsUpdate=!0)},it.requestPaint();return}let Xt;try{Xt=it.getElementImageDefaultSize(It)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;it.requestPaint();return}let Jt=Math.ceil(Xt.width),bt=Math.ceil(Xt.height);if(Jt===0||bt===0)return;(nt||D.__width!==Jt||D.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Jt,D.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,It,{width:Jt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(B.length>0){if(j&&nt){let it=ce(B[0]);e.texStorage2D(i.TEXTURE_2D,pt,K,it.width,it.height)}for(let it=0,Xt=B.length;it<Xt;it++)U=B[it],j?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,te,de,U):e.texImage2D(i.TEXTURE_2D,it,K,te,de,U);A.generateMipmaps=!1}else if(j){if(nt){let it=ce(It);e.texStorage2D(i.TEXTURE_2D,pt,K,it.width,it.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,te,de,It)}else e.texImage2D(i.TEXTURE_2D,0,K,te,de,It);M(A)&&A.mipmapsAutoUpdate===!0&&_(kt),ee.__version=Qt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Vt(D,A,_t){if(A.image.length!==6)return;let kt=Ft(D,A),Pt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_t);let Qt=n.get(Pt);if(Pt.version!==Qt.__version||kt===!0){e.activeTexture(i.TEXTURE0+_t);let ee=We.getPrimaries(We.workingColorSpace),Lt=A.colorSpace===Hs?null:We.getPrimaries(A.colorSpace),It=A.colorSpace===Hs||ee===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let te=A.isCompressedTexture||A.image[0].isCompressedTexture,de=A.image[0]&&A.image[0].isDataTexture,K=[];for(let bt=0;bt<6;bt++)!te&&!de?K[bt]=v(A.image[bt],!0,s.maxCubemapSize):K[bt]=de?A.image[bt].image:A.image[bt],K[bt]=Yt(A,K[bt]);let U=K[0],B=r.convert(A.format,A.colorSpace),j=r.convert(A.type),nt=S(A.internalFormat,B,j,A.normalized,A.colorSpace),lt=A.isVideoTexture!==!0,pt=Qt.__version===void 0||kt===!0,it=Pt.dataReady,Xt=T(A,U);Mt(i.TEXTURE_CUBE_MAP,A);let Jt;if(A.isDepthTexture){if(nt=g(A.format===ms,A.type),pt)if(lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,nt,U.width,U.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,nt,U.width,U.height,0,B,j,null)}else if(te){lt&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,nt,U.width,U.height);for(let bt=0;bt<6;bt++){Jt=K[bt].mipmaps;for(let ne=0;ne<Jt.length;ne++){let G=Jt[ne];A.format!==ns?B!==null?lt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,G.width,G.height,B,G.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,nt,G.width,G.height,0,G.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,G.width,G.height,B,j,G.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,nt,G.width,G.height,0,B,j,G.data)}}}else{if(Jt=A.mipmaps,lt&&pt){Jt.length>0&&Xt++;let bt=ce(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,nt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(de){lt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,K[bt].width,K[bt].height,B,j,K[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,nt,K[bt].width,K[bt].height,0,B,j,K[bt].data);for(let ne=0;ne<Jt.length;ne++){let W=Jt[ne].image[bt].image;lt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,W.width,W.height,B,j,W.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,nt,W.width,W.height,0,B,j,W.data)}}else{lt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,B,j,K[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,nt,B,j,K[bt]);for(let ne=0;ne<Jt.length;ne++){let G=Jt[ne];lt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,B,j,G.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,nt,B,j,G.image[bt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Qt.__version=Pt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Dt(D,A,_t,kt,Pt,Qt){let ee=r.convert(_t.format,_t.colorSpace),Lt=r.convert(_t.type),It=S(_t.internalFormat,ee,Lt,_t.normalized,_t.colorSpace),te=n.get(A),de=n.get(_t);if(de.__renderTarget=A,!te.__hasExternalTextures){let K=Math.max(1,A.width>>Qt),U=Math.max(1,A.height>>Qt);Pt===i.TEXTURE_3D||Pt===i.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Qt,It,K,U,A.depth,0,ee,Lt,null):e.texImage2D(Pt,Qt,It,K,U,0,ee,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Ct(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Pt,de.__webglTexture,0,$t(A)):(Pt===i.TEXTURE_2D||Pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,kt,Pt,de.__webglTexture,Qt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(D,A,_t){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let kt=A.depthTexture,Pt=kt&&kt.isDepthTexture?kt.type:null,Qt=g(A.stencilBuffer,Pt),ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(A),Qt,A.width,A.height):_t?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(A),Qt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Qt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,D)}else{let kt=A.textures;for(let Pt=0;Pt<kt.length;Pt++){let Qt=kt[Pt],ee=r.convert(Qt.format,Qt.colorSpace),Lt=r.convert(Qt.type),It=S(Qt.internalFormat,ee,Lt,Qt.normalized,Qt.colorSpace);Ct(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(A),It,A.width,A.height):_t?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(A),It,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,It,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(D,A,_t){let kt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pt=n.get(A.depthTexture);Pt.__renderTarget=A;let Qt=kt?A.depthTexture.image[0]:A.depthTexture.image;(!Pt.__webglTexture||Qt.width!==A.width||Qt.height!==A.height)&&(Qt.width=A.width,Qt.height=A.height,A.depthTexture.needsUpdate=!0),kt?Kt(A.depthTexture,0):Gt(A.depthTexture,0);let ee=Pt.__webglTexture,Lt=$t(A),It=kt?i.TEXTURE_CUBE_MAP_POSITIVE_X+_t:i.TEXTURE_2D,te=A.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ds)Ct(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,It,ee,0,Lt):i.framebufferTexture2D(i.FRAMEBUFFER,te,It,ee,0);else if(A.depthTexture.format===ms)Ct(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,It,ee,0,Lt):i.framebufferTexture2D(i.FRAMEBUFFER,te,It,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(D){let A=n.get(D),_t=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let kt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),kt){let Pt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,kt.removeEventListener("dispose",Pt)};kt.addEventListener("dispose",Pt),A.__depthDisposeCallback=Pt}A.__boundDepthTexture=kt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(_t)for(let kt=0;kt<6;kt++)pe(A.__webglFramebuffer[kt],D,kt);else D.texture.mipmaps.length>0?pe(A.__webglFramebuffer[0],D,0):pe(A.__webglFramebuffer,D,0);else if(_t){A.__webglDepthbuffer=[];for(let kt=0;kt<6;kt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[kt]),A.__webglDepthbuffer[kt]===void 0)A.__webglDepthbuffer[kt]=i.createRenderbuffer(),ae(A.__webglDepthbuffer[kt],D,!1);else{let Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=A.__webglDepthbuffer[kt];i.bindRenderbuffer(i.RENDERBUFFER,Qt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Qt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ae(A.__webglDepthbuffer,D,!1);else{let Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Qt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Qt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(D,A,_t){let kt=n.get(D);A!==void 0&&Dt(kt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_t!==void 0&&Se(D)}function De(D){let A=D.texture,_t=n.get(D),kt=n.get(A);D.addEventListener("dispose",P),I(D);let Pt=D.textures,Qt=D.isWebGLCubeRenderTarget===!0,ee=Pt.length>1;if(ee||(kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture()),kt.__version=A.version,o.memory.textures++),Qt){_t.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(A.mipmaps.length>0){_t.__webglFramebuffer[Lt]=[];for(let It=0;It<A.mipmaps.length;It++)_t.__webglFramebuffer[Lt][It]=i.createFramebuffer()}else _t.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){_t.__webglFramebuffer=[];for(let Lt=0;Lt<A.mipmaps.length;Lt++)_t.__webglFramebuffer[Lt]=i.createFramebuffer()}else _t.__webglFramebuffer=i.createFramebuffer();if(ee)for(let Lt=0,It=Pt.length;Lt<It;Lt++){let te=n.get(Pt[Lt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ct(D)===!1){_t.__webglMultisampledFramebuffer=i.createFramebuffer(),_t.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Pt.length;Lt++){let It=Pt[Lt];_t.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_t.__webglColorRenderbuffer[Lt]);let te=r.convert(It.format,It.colorSpace),de=r.convert(It.type),K=S(It.internalFormat,te,de,It.normalized,It.colorSpace,D.isXRRenderTarget===!0),U=$t(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,K,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(_t.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(_t.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Qt){e.bindTexture(i.TEXTURE_CUBE_MAP,kt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,A);for(let Lt=0;Lt<6;Lt++)if(A.mipmaps.length>0)for(let It=0;It<A.mipmaps.length;It++)Dt(_t.__webglFramebuffer[Lt][It],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,It);else Dt(_t.__webglFramebuffer[Lt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);M(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(ee){for(let Lt=0,It=Pt.length;Lt<It;Lt++){let te=Pt[Lt],de=n.get(te),K=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,de.__webglTexture),Mt(K,te),Dt(_t.__webglFramebuffer,D,te,i.COLOR_ATTACHMENT0+Lt,K,0),M(te)&&_(K)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,kt.__webglTexture),Mt(Lt,A),A.mipmaps.length>0)for(let It=0;It<A.mipmaps.length;It++)Dt(_t.__webglFramebuffer[It],D,A,i.COLOR_ATTACHMENT0,Lt,It);else Dt(_t.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Lt,0);M(A)?_(Lt):A.mipmaps.length>0&&i.texParameteri(Lt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Se(D)}function O(D){let A=D.textures;for(let _t=0,kt=A.length;_t<kt;_t++){let Pt=A[_t];if(M(Pt)&&Pt.mipmapsAutoUpdate===!0){let Qt=E(D),ee=n.get(Pt).__webglTexture;e.bindTexture(Qt,ee),_(Qt),e.unbindTexture()}}}let Wt=[];function zt(D){if(D.samples>0){if(Ct(D)===!1){let A=D.textures,_t=D.width,kt=D.height,Pt=i.COLOR_BUFFER_BIT,Qt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(D),Lt=A.length>1;if(Lt)for(let te=0;te<A.length;te++)e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let te=0;te<A.length;te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Pt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Pt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[te]);let de=n.get(A[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,_t,kt,0,0,_t,kt,Pt,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+te),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Wt.push(Qt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let te=0;te<A.length;te++){e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ee.__webglColorRenderbuffer[te]);let de=n.get(A[te]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function $t(D){return Math.min(s.maxSamples,D.samples)}function Ct(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function le(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Yt(D,A){let _t=D.colorSpace,kt=D.format,Pt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||_t!==ta&&_t!==Hs&&(We.getTransfer(_t)===en?(kt!==ns||Pt!==xi)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",_t)),A}function ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=ot,this.getTextureUnits=At,this.setTextureUnits=wt,this.setTexture2D=Gt,this.setTexture2DArray=Zt,this.setTexture3D=oe,this.setTextureCube=Kt,this.rebindTextures=we,this.setupRenderTarget=De,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ct,this.dispose=Z}function bv(i,t){function e(n,s=Hs){let r,o=We.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===pu)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===_u)return i.RGB;if(n===ns)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===El||n===Tl||n===Al||n===ka||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ha||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:wv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends fs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",x=new qu,p={},v=e.getContextAttributes(),M=null,_=null,E=[],S=[],g=new jt,T=null,I=null,C=new In;C.viewport=new tn;let F=new In;F.viewport=new tn;let P=[C,F],N=new ll,$=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let Gt=E[dt];return Gt===void 0&&(Gt=new po,E[dt]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(dt){let Gt=E[dt];return Gt===void 0&&(Gt=new po,E[dt]=Gt),Gt.getGripSpace()},this.getHand=function(dt){let Gt=E[dt];return Gt===void 0&&(Gt=new po,E[dt]=Gt),Gt.getHandSpace()};function et(dt){let Gt=S.indexOf(dt.inputSource);if(Gt===-1)return;let Zt=E[Gt];Zt!==void 0&&(Zt.update(dt.inputSource,dt.frame,l||o),Zt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function L(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",ct);for(let dt=0;dt<E.length;dt++){let Gt=S[dt];Gt!==null&&(S[dt]=null,E[dt].disconnect(Gt))}$=null,Z=null,x.reset();for(let dt in p)delete p[dt];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,_=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),I!==null){let dt=I.camera;dt.fov=I.fov,dt.zoom=I.zoom,dt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){a=dt,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(dt){l=dt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",L),s.addEventListener("inputsourceschange",ct),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Zt=null,oe=null,Kt=null;v.depth&&(Kt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Zt=v.stencil?ms:ds,oe=v.stencil?Nr:es);let Ht={colorFormat:e.RGBA8,depthFormat:Kt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new pn(d.textureWidth,d.textureHeight,{format:ns,type:xi,depthTexture:new Us(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Zt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Zt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Zt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new pn(f.framebufferWidth,f.framebufferHeight,{format:ns,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(dt){for(let Gt=0;Gt<dt.removed.length;Gt++){let Zt=dt.removed[Gt],oe=S.indexOf(Zt);oe>=0&&(S[oe]=null,E[oe].disconnect(Zt))}for(let Gt=0;Gt<dt.added.length;Gt++){let Zt=dt.added[Gt],oe=S.indexOf(Zt);if(oe===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=S.length){S.push(Zt),oe=Ht;break}else if(S[Ht]===null){S[Ht]=Zt,oe=Ht;break}if(oe===-1)break}let Kt=E[oe];Kt&&Kt.connect(Zt)}}function q(dt,Gt){Gt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(Gt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let Gt=dt.near,Zt=dt.far;x.texture!==null&&(x.depthNear>0&&(Gt=x.depthNear),x.depthFar>0&&(Zt=x.depthFar)),N.near=F.near=C.near=Gt,N.far=F.far=C.far=Zt,($!==N.near||Z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),$=N.near,Z=N.far),N.layers.mask=dt.layers.mask|6,C.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let oe=dt.parent,Kt=N.cameras;q(N,oe);for(let Ht=0;Ht<Kt.length;Ht++)q(Kt[Ht],oe);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&dt.isPerspectiveCamera&&(I={camera:dt,fov:dt.fov,zoom:dt.zoom}),ot(dt,N,oe)};function ot(dt,Gt,Zt){Zt===null?dt.matrix.copy(Gt.matrixWorld):(dt.matrix.copy(Zt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(Gt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(Gt.projectionMatrix),dt.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=ho*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(dt){c=dt,d!==null&&(d.fixedFoveation=dt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=dt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(dt){return p[dt]};let At=null;function wt(dt,Gt){if(h=Gt.getViewerPose(l||o),m=Gt,h!==null){let Zt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let oe=!1;Zt.length!==N.cameras.length&&(N.cameras.length=0,oe=!0);for(let at=0;at<Zt.length;at++){let Mt=Zt[at],Ft=null;if(f!==null)Ft=f.getViewport(Mt);else{let Rt=u.getViewSubImage(d,Mt);Ft=Rt.viewport,at===0&&(t.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(_))}let mt=P[at];mt===void 0&&(mt=new In,mt.layers.enable(at),mt.viewport=new tn,P[at]=mt),mt.matrix.fromArray(Mt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Mt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),at===0&&(N.matrix.copy(mt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),oe===!0&&N.cameras.push(mt)}let Kt=s.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let at=u.getDepthInformation(Zt[0]);at&&at.isValid&&at.texture&&x.init(at,s.renderState)}if(Kt&&Kt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<Zt.length;at++){let Mt=Zt[at].camera;if(Mt){let Ft=p[Mt];Ft||(Ft=new ua,p[Mt]=Ft);let mt=u.getCameraImage(Mt);Ft.sourceTexture=mt}}}}for(let Zt=0;Zt<E.length;Zt++){let oe=S[Zt],Kt=E[Zt];oe!==null&&Kt!==void 0&&Kt.update(oe,Gt,l||o)}At&&At(dt,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),m=null}let re=new cf;re.setAnimationLoop(wt),this.setAnimationLoop=function(dt){At=dt},this.dispose=function(){}}},Tv=new fe,_f=new Fe;_f.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Ru(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,M,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,v,M):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===ri&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===ri&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(_f),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,v,M){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=M*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,v){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ri&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function o(v,M){let _=M.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,M){let _=s[v.id];_===void 0&&(m(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",x));let E=M.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let M=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,g=_.length;S<g;S++){let T=_[S];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)h(T[I],S,I,E);else h(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(d(v,M,_,E)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let T=0;for(let I=0;I<g.length;I++){let C=g[I],F=y(C,!0);u(C,v.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,E){let S=v.value,g=M+"_"+_;if(Array.isArray(S)){E[g]===void 0&&(E[g]=[]);let T=E[g],I=!1;for(let C=0;C<S.length;C++)f(S[C],T,C)===!0&&(I=!0);return I}return f(S,E,g)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let M=v.uniforms,_=0,E=16;for(let g=0,T=M.length;g<T;g++){let I=Array.isArray(M[g])?M[g]:[M[g]];for(let C=0,F=I.length;C<F;C++){let P=I[C],N=Array.isArray(P.value)?P.value:[P.value],$=Array.isArray(M[g])||Array.isArray(P.value),Z=_;for(let L=0,ct=N.length;L<ct;L++){let q=N[L],ot=y(q,$),At=_%E,wt=At%ot.boundary,re=At+wt;_+=wt,re!==0&&E-re<ot.storage&&(_+=E-re),L===0&&(Z=_),_+=ot.storage}let et=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new et((_-Z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=Z}}let S=_%E;return S>0&&(_+=E-S),v.__size=_,v.__cache={},this}function y(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(v){let M=v.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gs=null;function Pv(){return gs===null&&(gs=new ca(Cv,16,16,pr,wn),gs.name="DFG_LUT",gs.minFilter=ti,gs.magFilter=ti,gs.wrapS=us,gs.wrapT=us,gs.generateMipmaps=!1,gs.needsUpdate=!0),gs}var mr=class{constructor(t={}){let{canvas:e=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=f,x=new Set([_l,xl,gl]),p=new Set([xi,es,wo,Nr,fl,pl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,g=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,P=null,N=null,$=null,Z=null;this._outputColorSpace=Un;let et=0,L=0,ct=null,q=-1,ot=null,At=new tn,wt=new tn,re=null,dt=new ve(0),Gt=0,Zt=e.width,oe=e.height,Kt=1,Ht=null,St=null,at=new tn(0,0,Zt,oe),Mt=new tn(0,0,Zt,oe),Ft=!1,mt=new or,Rt=new Xc,Tt=!1,Vt=!1,Dt=new fe,ae=new tt,pe=new tn,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function De(){return ct===null?Kt:1}let O=n;function Wt(R,Q){return e.getContext(R,Q)}let zt,$t,Ct,le,Yt,ce,D,A,_t,kt,Pt,Qt,ee,Lt,It,te,de,K,U,B,j,nt,lt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let Q="webgl2";if(O=Wt(Q,R),O===null)throw Wt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Le("WebGLRenderer: "+R.message),R}function pt(){zt=new H1(O),zt.init(),j=new bv(O,zt),$t=new P1(O,zt,t,j),Ct=new Mv(O,zt),$t.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),N=O.createFramebuffer(),$=O.createFramebuffer(),Z=O.createFramebuffer(),le=new W1(O),Yt=new av,ce=new Sv(O,zt,Ct,Yt,$t,j,le),D=new k1(C),A=new Vm(O),nt=new R1(O,A),_t=new G1(O,A,le,nt),kt=new q1(O,_t,A,nt,le),K=new X1(O,$t,ce),It=new I1(Yt),Pt=new ov(C,D,zt,$t,nt,It),Qt=new Av(C,Yt),ee=new lv,Lt=new mv(zt),de=new A1(C,D,Ct,kt,m,c),te=new yv(C,kt,$t),lt=new Rv(O,le,$t,Ct),U=new C1(O,zt,le),B=new V1(O,zt,le),le.programs=Pt.programs,C.capabilities=$t,C.extensions=zt,C.properties=Yt,C.renderLists=ee,C.shadowMap=te,C.state=Ct,C.info=le}y!==xi&&(I=new $1(y,e.width,e.height,a,s,r));let it=new Yu(C,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Kt},this.setPixelRatio=function(R){R===void 0||R===Kt||(Kt=R,this.setSize(Zt,oe,!1))},this.getSize=function(R){return R.set(Zt,oe)},this.setSize=function(R,Q,gt=!0){if(it.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Zt=R,oe=Q,e.width=Math.floor(R*Kt),e.height=Math.floor(Q*Kt),gt===!0&&(e.style.width=R+"px",e.style.height=Q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(Zt*Kt,oe*Kt).floor()},this.setDrawingBufferSize=function(R,Q,gt){Zt=R,oe=Q,Kt=gt,e.width=Math.floor(R*gt),e.height=Math.floor(Q*gt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.setEffects=function(R){if(y===xi){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Q=0;Q<R.length;Q++)if(R[Q].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(At)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,Q,gt,V){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,Q,gt,V),Ct.viewport(At.copy(at).multiplyScalar(De()).round())},this.getScissor=function(R){return R.copy(Mt)},this.setScissor=function(R,Q,gt,V){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,Q,gt,V),Ct.scissor(wt.copy(Mt).multiplyScalar(De()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){Ct.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,gt=!0){let V=0;if(R){let rt=!1;if(ct!==null){let Ut=ct.texture.format;rt=x.has(Ut)}if(rt){let Ut=ct.texture.type,Et=p.has(Ut),J=de.getClearColor(),Ot=de.getClearAlpha(),Bt=J.r,ue=J.g,Ie=J.b;Et?(v[0]=Bt,v[1]=ue,v[2]=Ie,v[3]=Ot,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Bt,M[1]=ue,M[2]=Ie,M[3]=Ot,O.clearBufferiv(O.COLOR,0,M))}else V|=O.COLOR_BUFFER_BIT}Q&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),I!==null&&I.dispose(),de.dispose(),ee.dispose(),Lt.dispose(),ce.dispose(),Yt.dispose(),D.dispose(),kt.dispose(),_t.dispose(),nt.dispose(),lt.dispose(),Pt.dispose(),it.dispose(),it.removeEventListener("sessionstart",w),it.removeEventListener("sessionend",z),H.stop()};function Xt(R){R.preventDefault(),ia("WebGLRenderer: Context Lost."),F=!0}function Jt(){ia("WebGLRenderer: Context Restored."),F=!1;let R=le.autoReset,Q=te.enabled,gt=te.autoUpdate,V=te.needsUpdate,rt=te.type;pt(),le.autoReset=R,te.enabled=Q,te.autoUpdate=gt,te.needsUpdate=V,te.type=rt}function bt(R){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let Q=R.target;Q.removeEventListener("dispose",ne),G(Q)}function G(R){W(R),Yt.remove(R)}function W(R){let Q=Yt.get(R).programs;Q!==void 0&&(Q.forEach(function(gt){Pt.releaseProgram(gt)}),(R.isShaderMaterial||R.isNodeMaterial)&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,gt,V,rt,Ut){Q===null&&(Q=Se);let Et=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,J=he(R,Q,gt,V,rt);Ct.setMaterial(V,Et);let Ot=gt.index,Bt=1;if(V.wireframe===!0){if(Ot=_t.getWireframeAttribute(gt),Ot===void 0)return;Bt=2}let ue=gt.drawRange,Ie=gt.attributes.position,Me=ue.start*Bt,Te=(ue.start+ue.count)*Bt;Ut!==null&&(Me=Math.max(Me,Ut.start*Bt),Te=Math.min(Te,(Ut.start+Ut.count)*Bt)),Ot!==null?(Me=Math.max(Me,0),Te=Math.min(Te,Ot.count)):Ie!=null&&(Me=Math.max(Me,0),Te=Math.min(Te,Ie.count));let Ge=Te-Me;if(Ge<0||Ge===1/0)return;nt.setup(rt,V,J,gt,Ot);let ke,rn=U;if(Ot!==null&&(ke=A.get(Ot),rn=B,rn.setIndex(ke)),rt.isMesh)V.wireframe===!0?(Ct.setLineWidth(V.wireframeLinewidth*De()),rn.setMode(O.LINES)):rn.setMode(O.TRIANGLES);else if(rt.isLine){let Dn=V.linewidth;Dn===void 0&&(Dn=1),Ct.setLineWidth(Dn*De()),rt.isLineSegments?rn.setMode(O.LINES):rt.isLineLoop?rn.setMode(O.LINE_LOOP):rn.setMode(O.LINE_STRIP)}else rt.isPoints?rn.setMode(O.POINTS):rt.isSprite&&rn.setMode(O.TRIANGLES);if(rt.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))rn.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let Dn=rt._multiDrawStarts,be=rt._multiDrawCounts,kn=rt._multiDrawCount,Qe=Ot?A.get(Ot).bytesPerElement:1,Qs=Yt.get(V).currentProgram.getUniforms();for(let Hn=0;Hn<kn;Hn++)Qs.setValue(O,"_gl_DrawID",Hn),rn.render(Dn[Hn]/Qe,be[Hn])}else if(rt.isInstancedMesh)rn.renderInstances(Me,Ge,rt.count);else if(gt.isInstancedBufferGeometry){let Dn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,be=Math.min(gt.instanceCount,Dn);rn.renderInstances(Me,Ge,be)}else rn.render(Me,Ge)};function Y(R,Q,gt,V){P!==null&&R.isNodeMaterial&&P.setObject(V,R),Tt===!0&&It.setState(R,gt,!1),R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Nt(R,Q,V),R.side=dr,R.needsUpdate=!0,Nt(R,Q,V),R.side=ze):Nt(R,Q,V)}this.compile=function(R,Q,gt=null){gt===null&&(gt=R),P!==null&&P.renderStart(R,Q,gt),S=Lt.get(gt),S.init(Q),T.push(S),gt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),R!==gt&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Vt=this.localClippingEnabled,Tt=It.init(this.clippingPlanes,Vt),Tt===!0&&It.setGlobalState(this.clippingPlanes,Q),P!==null&&te.render(S.state.shadowsArray,gt,Q);let V=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ut=rt.material;if(Ut)if(Array.isArray(Ut))for(let Et=0;Et<Ut.length;Et++){let J=Ut[Et];Y(J,gt,Q,rt),V.add(J)}else Y(Ut,gt,Q,rt),V.add(Ut)}),S=T.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(R,Q,gt=null){let V=this.compile(R,Q,gt);return new Promise(rt=>{function Ut(){if(V.forEach(function(Et){let Ot=Yt.get(Et).currentProgram;(Ot===void 0||Ot.isReady())&&V.delete(Et)}),V.size===0){rt(R);return}setTimeout(Ut,10)}zt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let k=null;function b(R){k&&k(R)}function w(){H.stop()}function z(){H.start()}let H=new cf;H.setAnimationLoop(b),typeof self<"u"&&H.setContext(self),this.setAnimationLoop=function(R){k=R,it.setAnimationLoop(R),R===null?H.stop():H.start()},it.addEventListener("sessionstart",w),it.addEventListener("sessionend",z),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;P!==null&&P.renderStart(R,Q);let gt=it.enabled===!0&&it.isPresenting===!0,V=I!==null&&(ct===null||gt)&&I.begin(C,ct);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(Q),Q=it.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Q,ct),S=Lt.get(R,T.length),S.init(Q),S.state.textureUnits=ce.getTextureUnits(),T.push(S),Dt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Rt.setFromArrayCamera(Q):mt.setFromProjectionMatrix(Dt,ki,Q.reversedDepth),Vt=this.localClippingEnabled,Tt=It.init(this.clippingPlanes,Vt),E=ee.get(R,g.length),E.init(),g.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&X(Et,Q,-1/0,C.sortObjects)}X(R,Q,0,C.sortObjects),E.finish(),P!==null&&P.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(Ht,St),we=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,we&&de.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&It.beginShadows();let rt=S.state.shadowsArray;if(te.render(rt,R,Q),Tt===!0&&It.endShadows(),(V&&I.hasRenderPass())===!1){let Et=E.opaque,J=E.transmissive;if(S.setupLights(),Q.isArrayCamera){let Ot=Q.cameras;if(J.length>0)for(let Bt=0,ue=Ot.length;Bt<ue;Bt++){let Ie=Ot[Bt];ht(Et,J,R,Ie)}we&&de.render(R);for(let Bt=0,ue=Ot.length;Bt<ue;Bt++){let Ie=Ot[Bt];st(E,R,Ie,Ie.viewport)}}else J.length>0&&ht(Et,J,R,Q),we&&de.render(R),st(E,R,Q)}ct!==null&&L===0&&(ce.updateMultisampleRenderTarget(ct),ce.updateRenderTargetMipmap(ct)),V&&I.end(C),R.isScene===!0&&R.onAfterRender(C,R,Q),nt.resetDefaultState(),q=-1,ot=null,T.pop(),T.length>0?(S=T[T.length-1],ce.setTextureUnits(S.state.textureUnits),Tt===!0&&It.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,P!==null&&P.renderEnd()};function X(R,Q,gt,V){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)gt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Et=Q.isArrayCamera?Rt:mt;if(!R.frustumCulled||R.intersectsFrustum(Et)){V&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Dt);let J=kt.update(R),Ot=R.material;Ot.visible&&E.push(R,J,Ot,gt,pe.z,null,Q)}}else if(R.isMesh||R.isLine||R.isPoints){let Et=Q.isArrayCamera?Rt:mt;if(!R.frustumCulled||R.intersectsFrustum(Et)){let J=kt.update(R),Ot=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),pe.copy(J.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ot)){let Bt=J.groups;for(let ue=0,Ie=Bt.length;ue<Ie;ue++){let Me=Bt[ue],Te=Ot[Me.materialIndex];Te&&Te.visible&&E.push(R,J,Te,gt,pe.z,Me,Q)}}else Ot.visible&&E.push(R,J,Ot,gt,pe.z,null,Q)}}}let Ut=R.children;for(let Et=0,J=Ut.length;Et<J;Et++)X(Ut[Et],Q,gt,V)}function st(R,Q,gt,V){let{opaque:rt,transmissive:Ut,transparent:Et}=R;S.setupLightsView(gt),Tt===!0&&It.setGlobalState(C.clippingPlanes,gt),V&&Ct.viewport(At.copy(V)),rt.length>0&&ut(rt,Q,gt),Ut.length>0&&ut(Ut,Q,gt),Et.length>0&&ut(Et,Q,gt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ht(R,Q,gt,V){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Me=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new pn(1,1,{generateMipmaps:!0,type:Me?wn:xi,minFilter:Dr,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let Ut=S.state.transmissionRenderTarget[V.id],Et=V.viewport||At;Ut.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let J=C.getRenderTarget(),Ot=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(Ut),C.getClearColor(dt),Gt=C.getClearAlpha(),Gt<1&&C.setClearColor(16777215,.5),C.clear(),we&&de.render(gt);let ue=C.toneMapping;C.toneMapping=ps;let Ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Tt===!0&&It.setGlobalState(C.clippingPlanes,V),ut(R,gt,V),ce.updateMultisampleRenderTarget(Ut),ce.updateRenderTargetMipmap(Ut),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Te=0,Ge=Q.length;Te<Ge;Te++){let ke=Q[Te],{object:rn,geometry:Dn,material:be,group:kn}=ke;if(be.side===ze&&rn.layers.test(V.layers)){let Qe=be.side;be.side=ri,be.needsUpdate=!0,vt(rn,gt,V,Dn,be,kn),be.side=Qe,be.needsUpdate=!0,Me=!0}}Me===!0&&(ce.updateMultisampleRenderTarget(Ut),ce.updateRenderTargetMipmap(Ut))}C.setRenderTarget(J,Ot,Bt),C.setClearColor(dt,Gt),Ie!==void 0&&(V.viewport=Ie),C.toneMapping=ue}function ut(R,Q,gt){let V=Q.isScene===!0?Q.overrideMaterial:null;for(let rt=0,Ut=R.length;rt<Ut;rt++){let Et=R[rt],{object:J,geometry:Ot,group:Bt}=Et,ue=Et.material;ue.allowOverride===!0&&V!==null&&(ue=V),J.layers.test(gt.layers)&&vt(J,Q,gt,Ot,ue,Bt)}}function vt(R,Q,gt,V,rt,Ut){P!==null&&rt.isNodeMaterial&&P.setObject(R,rt),R.onBeforeRender(C,Q,gt,V,rt,Ut),R.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(C,Q,gt,V,R,Ut),rt.transparent===!0&&rt.side===ze&&rt.forceSinglePass===!1?(rt.side=ri,rt.needsUpdate=!0,C.renderBufferDirect(gt,Q,V,rt,R,Ut),rt.side=dr,rt.needsUpdate=!0,C.renderBufferDirect(gt,Q,V,rt,R,Ut),rt.side=ze):C.renderBufferDirect(gt,Q,V,rt,R,Ut),R.onAfterRender(C,Q,gt,V,rt,Ut)}function ft(R){let Q=0;for(let gt of R)gt.texture!==null&&Q++;return Q}function Nt(R,Q,gt){Q.isScene!==!0&&(Q=Se);let V=Yt.get(R),rt=S.state.lights,Ut=S.state.shadowsArray,Et=rt.state.version,J=Pt.getParameters(R,rt.state,Ut,Q,gt,S.state.lightProbeGridArray),Ot=Pt.getProgramCacheKey(J),Bt=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Q.environment:null,V.fog=Q.fog;let ue=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=D.get(R.envMap||V.environment,ue),V.envMapRotation=V.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",ne),Bt=new Map,V.programs=Bt,V.programVariants=new Map);let Ie=Bt.get(Ot);if(Ie!==void 0){if(V.currentProgram===Ie&&V.lightsStateVersion===Et)return xe(R,J),Ie}else J.uniforms=Pt.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,gt,J),R.onBeforeCompile(J,C),Ie=Pt.acquireProgram(J,Ot),Bt.set(Ot,Ie),V.uniforms=J.uniforms;let Me=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Me.clippingPlanes=It.uniform),xe(R,J),V.needsLights=me(R),V.lightsStateVersion=Et,V.needsLights&&(Me.ambientLightColor.value=rt.state.ambient,Me.sunLights.value=rt.state.sun,Me.sunLightShadows.value=rt.state.sunShadow,Me.directionalLights.value=rt.state.directional,Me.directionalLightShadows.value=rt.state.directionalShadow,Me.spotLights.value=rt.state.spot,Me.spotLightShadows.value=rt.state.spotShadow,Me.rectAreaLights.value=rt.state.rectArea,Me.ltc_1.value=rt.state.rectAreaLTC1,Me.ltc_2.value=rt.state.rectAreaLTC2,Me.pointLights.value=rt.state.point,Me.pointLightShadows.value=rt.state.pointShadow,Me.hemisphereLights.value=rt.state.hemi,Me.sunShadowMatrix.value=rt.state.sunShadowMatrix,Me.sunShadowCascade.value=rt.state.sunShadowCascade,Me.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Me.spotLightMatrix.value=rt.state.spotLightMatrix,Me.spotLightMap.value=rt.state.spotLightMap,Me.pointShadowMatrix.value=rt.state.pointShadowMatrix),V.numLightProbeGrids=ft(S.state.lightProbeGridArray),V.currentProgram=Ie,V.uniformsList=null,Ie}function ie(R,Q,gt,V,rt){let Ut=Yt.get(R),Et=Ut.currentProgram.id+","+V+","+rt,J=Ut.programVariants.get(Et);return J===void 0?(J=Nt(R,Q,gt),Ut.programVariants.set(Et,J)):(Ut.currentProgram=J,Ut.uniformsList=null,Ut.outputColorSpace=V,Ut.toneMapping=rt),J}function ge(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=Eo.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function xe(R,Q){let gt=Yt.get(R);gt.outputColorSpace=Q.outputColorSpace,gt.batching=Q.batching,gt.batchingColor=Q.batchingColor,gt.instancing=Q.instancing,gt.instancingColor=Q.instancingColor,gt.instancingMorph=Q.instancingMorph,gt.skinning=Q.skinning,gt.morphTargets=Q.morphTargets,gt.morphNormals=Q.morphNormals,gt.morphColors=Q.morphColors,gt.morphTargetsCount=Q.morphTargetsCount,gt.numClippingPlanes=Q.numClippingPlanes,gt.numIntersection=Q.numClipIntersection,gt.vertexAlphas=Q.vertexAlphas,gt.vertexTangents=Q.vertexTangents,gt.toneMapping=Q.toneMapping}function he(R,Q,gt,V,rt){Q.isScene!==!0&&(Q=Se),ce.resetTextureUnits();let Ut=Q.fog,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?Q.environment:null,J=ct===null?C.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:We.workingColorSpace,Ot=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Bt=D.get(V.envMap||Et,Ot),ue=V.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Ie=!!gt.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Me=!!gt.morphAttributes.position,Te=!!gt.morphAttributes.normal,Ge=!!gt.morphAttributes.color,ke=ps;V.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ke=C.toneMapping);let rn=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Dn=rn!==void 0?rn.length:0,be=Yt.get(V),kn=S.state.lights;if(Tt===!0&&(Vt===!0||R!==ot)){let un=R===ot&&V.id===q;It.setState(V,R,un)}let Qe=!1,Qs=!1;V.version===be.__version?be.needsLights&&be.lightsStateVersion!==kn.state.version||rt.isBatchedMesh&&be.batching===!1||!rt.isBatchedMesh&&be.batching===!0||rt.isBatchedMesh&&be.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&be.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&be.instancing===!1||!rt.isInstancedMesh&&be.instancing===!0||rt.isSkinnedMesh&&be.skinning===!1||!rt.isSkinnedMesh&&be.skinning===!0||rt.isInstancedMesh&&be.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&be.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&be.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&be.instancingMorph===!1&&rt.morphTexture!==null||be.envMap!==Bt||V.fog===!0&&be.fog!==Ut||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==It.numPlanes||be.numIntersection!==It.numIntersection)||be.vertexAlphas!==ue||be.vertexTangents!==Ie||be.morphTargets!==Me||be.morphNormals!==Te||be.morphColors!==Ge||be.morphTargetsCount!==Dn||be.numLightProbeGrids!==ft(S.state.lightProbeGridArray)?Qe=!0:(be.outputColorSpace!==J||be.toneMapping!==ke)&&(Qs=!0):(Qe=!0,be.__version=V.version);let Hn=be.currentProgram;(Qe===!0||Qs===!0)&&(Hn=Qs===!0?ie(V,Q,rt,J,ke):Nt(V,Q,rt),P&&V.isNodeMaterial&&P.onUpdateProgram(V,Hn,be));let jn=!1,Bi=!1,As=!1,He=Hn.getUniforms(),vn=be.uniforms;if(Ct.useProgram(Hn.program)&&(jn=!0,Bi=!0,As=!0),V.id!==q&&(q=V.id,Bi=!0),jn||ot!==R){Ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),He.setValue(O,"projectionMatrix",R.projectionMatrix),He.setValue(O,"viewMatrix",R.matrixWorldInverse);let Nn=He.map.cameraPosition;Nn!==void 0&&Nn.setValue(O,ae.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&He.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&He.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),ot!==R&&(ot=R,Bi=!0,As=!0)}if(be.needsLights&&(kn.state.sunShadowMap.length>0&&He.setValue(O,"sunShadowMap",kn.state.sunShadowMap,ce),kn.state.directionalShadowMap.length>0&&He.setValue(O,"directionalShadowMap",kn.state.directionalShadowMap,ce),kn.state.spotShadowMap.length>0&&He.setValue(O,"spotShadowMap",kn.state.spotShadowMap,ce),kn.state.pointShadowMap.length>0&&He.setValue(O,"pointShadowMap",kn.state.pointShadowMap,ce)),rt.isSkinnedMesh){He.setOptional(O,rt,"bindMatrix"),He.setOptional(O,rt,"bindMatrixInverse");let un=rt.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),He.setValue(O,"boneTexture",un.boneTexture,ce))}rt.isBatchedMesh&&(He.setOptional(O,rt,"batchingTexture"),He.setValue(O,"batchingTexture",rt._matricesTexture,ce),He.setOptional(O,rt,"batchingIdTexture"),He.setValue(O,"batchingIdTexture",rt._indirectTexture,ce),He.setOptional(O,rt,"batchingColorTexture"),rt._colorsTexture!==null&&He.setValue(O,"batchingColorTexture",rt._colorsTexture,ce));let Gn=gt.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&K.update(rt,gt,Hn),(Bi||be.receiveShadow!==rt.receiveShadow)&&(be.receiveShadow=rt.receiveShadow,He.setValue(O,"receiveShadow",rt.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&Q.environment!==null&&(vn.envMapIntensity.value=Q.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Pv()),Bi){if(He.setValue(O,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&se(vn,As),Ut&&V.fog===!0&&Qt.refreshFogUniforms(vn,Ut),Qt.refreshMaterialUniforms(vn,V,Kt,oe,S.state.transmissionRenderTarget[R.id]),be.needsLights&&be.numLightProbeGrids>0){let un=_,Nn=0;for(let cs of S.state.lightProbeGridArray)cs.texture!==null&&(un.textures[Nn]=cs.texture,un.min[Nn]=cs.boundingBox.min,un.max[Nn]=cs.boundingBox.max,un.resolution[Nn]=cs.resolution,un.intensity[Nn]=cs.intensity,Nn++);for(let cs in un)un[cs].length=Nn;vn.probesSH.value=un.textures,vn.probesMin.value=un.min,vn.probesMax.value=un.max,vn.probesResolution.value=un.resolution,vn.probesIntensity.value=un.intensity}Eo.upload(O,ge(be),vn,ce)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Eo.upload(O,ge(be),vn,ce),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&He.setValue(O,"center",rt.center),He.setValue(O,"modelViewMatrix",rt.modelViewMatrix),He.setValue(O,"normalMatrix",rt.normalMatrix),He.setValue(O,"modelMatrix",rt.matrixWorld),V.uniformsGroups!==void 0){let un=V.uniformsGroups;for(let Nn=0,cs=un.length;Nn<cs;Nn++){let h0=un[Nn];lt.update(h0,Hn),lt.bind(h0,Hn)}}return Hn}function se(R,Q){R.ambientLightColor.needsUpdate=Q,R.sunLights.needsUpdate=Q,R.sunLightShadows.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function me(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(R,Q,gt){let V=Yt.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Yt.get(R.texture).__webglTexture=Q,Yt.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:gt,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){let gt=Yt.get(R);gt.__webglFramebuffer=Q,gt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,gt=0){ct=R,et=Q,L=gt;let V=null,rt=!1,Ut=!1;if(R){let J=Yt.get(R);if(J.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(O.FRAMEBUFFER,J.__webglFramebuffer),At.copy(R.viewport),wt.copy(R.scissor),re=R.scissorTest,Ct.viewport(At),Ct.scissor(wt),Ct.setScissorTest(re),q=-1;return}else if(J.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(J.__hasExternalTextures)ce.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ue=R.depthTexture;if(J.__boundDepthTexture!==ue){if(ue!==null&&Yt.has(ue)&&(R.width!==ue.image.width||R.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ut=!0);let Bt=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Bt[Q])?V=Bt[Q][gt]:V=Bt[Q],rt=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?V=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[gt]:V=Bt,At.copy(R.viewport),wt.copy(R.scissor),re=R.scissorTest}else At.copy(at).multiplyScalar(Kt).round(),wt.copy(Mt).multiplyScalar(Kt).round(),re=Ft;if(gt!==0&&(V=N),Ct.bindFramebuffer(O.FRAMEBUFFER,V)&&Ct.drawBuffers(R,V),Ct.viewport(At),Ct.scissor(wt),Ct.setScissorTest(re),rt){let J=Yt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J.__webglTexture,gt)}else if(Ut){let J=Q;for(let Ot=0;Ot<R.textures.length;Ot++){let Bt=Yt.get(R.textures[Ot]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ot,Bt.__webglTexture,gt,J)}}else if(R!==null&&gt!==0){let J=Yt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,J.__webglTexture,gt)}q=-1};function Oe(R){let Q=Yt.get(R);return(Q.__readFormat!==R.format||Q.__readType!==R.type)&&(Q.__readFormat=R.format,Q.__readType=R.type,Q.__formatReadable=$t.textureFormatReadable(R.format),Q.__typeReadable=$t.textureTypeReadable(R.type)),Q}this.readRenderTargetPixels=function(R,Q,gt,V,rt,Ut,Et,J=0){if(!(R&&R.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Bt=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ot);try{let ue=R.textures[J],Ie=ue.format,Me=ue.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+J);let Te=Oe(ue);if(Te.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-V&&gt>=0&&gt<=R.height-rt&&O.readPixels(Q,gt,V,rt,j.convert(Ie),j.convert(Me),Ut)}finally{Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,gt,V,rt,Ut,Et,J=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Ot=Ot[Et]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(Q>=0&&Q<=R.width-V&&gt>=0&&gt<=R.height-rt){let Bt=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ot);let ue=R.textures[J],Ie=ue.format,Me=ue.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+J);let Te=Oe(ue);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.bufferData(O.PIXEL_PACK_BUFFER,Ut.byteLength,O.STREAM_READ),O.readPixels(Q,gt,V,rt,j.convert(Ie),j.convert(Me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Bt);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Id(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ut),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ge),O.deleteSync(ke),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,gt=0){let V=Math.pow(2,-gt),rt=Math.floor(R.image.width*V),Ut=Math.floor(R.image.height*V),Et=Q!==null?Q.x:0,J=Q!==null?Q.y:0;ce.setTexture2D(R,0),Ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,gt,0,0,Et,J,rt,Ut),Ct.unbindTexture()},this.copyTextureToTexture=function(R,Q,gt=null,V=null,rt=0,Ut=0){let Et,J,Ot,Bt,ue,Ie,Me,Te,Ge,ke=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(gt!==null)Et=gt.max.x-gt.min.x,J=gt.max.y-gt.min.y,Ot=gt.isBox3?gt.max.z-gt.min.z:1,Bt=gt.min.x,ue=gt.min.y,Ie=gt.isBox3?gt.min.z:0;else{let He=Math.pow(2,-rt);Et=Math.floor(R.width*He),J=Math.floor(R.height*He),R.isDataArrayTexture?Ot=ke.depth:R.isData3DTexture?Ot=Math.floor(ke.depth*He):Ot=1,Bt=0,ue=0,Ie=0}V!==null?(Me=V.x,Te=V.y,Ge=V.z):(Me=0,Te=0,Ge=0);let rn=j.convert(Q.format),Dn=j.convert(Q.type),be;Q.isData3DTexture?(ce.setTexture3D(Q,0),be=O.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ce.setTexture2DArray(Q,0),be=O.TEXTURE_2D_ARRAY):(ce.setTexture2D(Q,0),be=O.TEXTURE_2D),Ct.activeTexture(O.TEXTURE0),Ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),Ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Ct.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment);let kn=Ct.getParameter(O.UNPACK_ROW_LENGTH),Qe=Ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Qs=Ct.getParameter(O.UNPACK_SKIP_PIXELS),Hn=Ct.getParameter(O.UNPACK_SKIP_ROWS),jn=Ct.getParameter(O.UNPACK_SKIP_IMAGES);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,ue),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Ie);let Bi=R.isDataArrayTexture||R.isData3DTexture,As=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){let He=Yt.get(R),vn=Yt.get(Q),Gn=Yt.get(He.__renderTarget),un=Yt.get(vn.__renderTarget);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Nn=0;Nn<Ot;Nn++)Bi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,rt,Ie+Nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(Q).__webglTexture,Ut,Ge+Nn)),O.blitFramebuffer(Bt,ue,Bt+Et,ue+J,Me,Te,Me+Et,Te+J,O.DEPTH_BUFFER_BIT,O.NEAREST);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||Yt.has(R)){let He=Yt.get(R),vn=Yt.get(Q);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,$),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Z);for(let Gn=0;Gn<Ot;Gn++)Bi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.__webglTexture,rt,Ie+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,He.__webglTexture,rt),As?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vn.__webglTexture,Ut,Ge+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vn.__webglTexture,Ut),rt!==0?O.blitFramebuffer(Bt,ue,Bt+Et,ue+J,Me,Te,Me+Et,Te+J,O.COLOR_BUFFER_BIT,O.NEAREST):As?O.copyTexSubImage3D(be,Ut,Me,Te,Ge+Gn,Bt,ue,Et,J):O.copyTexSubImage2D(be,Ut,Me,Te,Bt,ue,Et,J);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else As?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(be,Ut,Me,Te,Ge,Et,J,Ot,rn,Dn,ke.data):Q.isCompressedArrayTexture?O.compressedTexSubImage3D(be,Ut,Me,Te,Ge,ke.width,ke.height,Ot,rn,ke.data):O.texSubImage3D(be,Ut,Me,Te,Ge,Et,J,Ot,rn,Dn,ke):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ut,Me,Te,Et,J,rn,Dn,ke.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ut,Me,Te,ke.width,ke.height,rn,ke.data):O.texSubImage2D(O.TEXTURE_2D,Ut,Me,Te,Et,J,rn,Dn,ke);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,kn),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qe),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Qs),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,Hn),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,jn),Ut===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&O.generateMipmap(be),Ct.unbindTexture()},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){et=0,L=0,ct=null,Ct.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var Wi="#16b364",wb=`
#app{width:1600px!important;height:900px!important;inset:auto!important;left:0;top:0;transform-origin:0 0;background:#fff}
.vp{position:absolute;inset:0;pointer-events:none;font-family:'Inter',system-ui,sans-serif;color:#0f172a;-webkit-font-smoothing:antialiased}
.vp *{box-sizing:border-box}
.vp .haze{position:absolute;inset:0;mix-blend-mode:multiply;background:
  radial-gradient(520px 360px at 60px -40px, rgba(22,179,100,.16), rgba(22,179,100,0) 70%),
  radial-gradient(620px 420px at 1600px 20px, rgba(22,179,100,.14), rgba(22,179,100,0) 70%)}
.vp .dots{position:absolute;right:0;top:0;width:420px;height:300px;opacity:.5;mix-blend-mode:multiply;
  background-image:radial-gradient(rgba(22,179,100,.35) 1px, transparent 1.4px);background-size:9px 9px;
  -webkit-mask-image:radial-gradient(360px 240px at 100% 0%, #000, transparent 75%);mask-image:radial-gradient(360px 240px at 100% 0%, #000, transparent 75%)}
.vp .logo{position:absolute;left:46px;top:22px;display:flex;align-items:center;gap:10px;font:800 23px/1 'Inter',sans-serif;letter-spacing:-.3px}
.vp .logo i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#22c55e,#0e9f55);position:relative;display:block}
.vp .logo i:after{content:'';position:absolute;left:8px;top:8px;width:14px;height:14px;border:3px solid #fff;border-radius:50%;border-right-color:transparent}
.vp .lang{position:absolute;right:46px;top:20px;height:32px;padding:0 14px;border:1px solid #e2e8f0;border-radius:16px;display:flex;align-items:center;gap:8px;font:600 13px/1 'Inter',sans-serif;background:#fff}
.vp .lang b{width:8px;height:8px;border-radius:50%;background:${Wi};display:block;box-shadow:0 0 0 4px rgba(22,179,100,.15)}
.vp .head{position:absolute;left:0;right:0;top:52px;text-align:center}
.vp .head .ver{font:800 22px/1 'Inter',sans-serif;letter-spacing:-.3px}
.vp .head .ver em{font-style:normal;color:${Wi}}
.vp .head h1{margin:10px 0 0;font:800 36px/1.05 'Inter',sans-serif;letter-spacing:-.8px}
.vp .head .rule{width:84px;height:4px;border-radius:3px;margin:12px auto 0;background:linear-gradient(90deg,rgba(22,179,100,0),${Wi} 30%,${Wi} 70%,rgba(22,179,100,0))}
.vp .head .date{margin-top:9px;font:500 13px/1 'Inter',sans-serif;color:#64748b}
.vp .pills{position:absolute;left:0;right:0;top:180px;display:flex;justify-content:center;gap:10px}
.vp .pill{height:34px;padding:0 15px;border:1px solid #e2e8f0;border-radius:17px;background:#fff;display:flex;align-items:center;gap:8px;font:600 13px/1 'Inter',sans-serif;color:#334155;transition:none}
.vp .pill i{width:15px;height:15px;border-radius:50%;border:1.6px solid #94a3b8;display:block;position:relative}
.vp .pill i:after{content:'';position:absolute;left:4px;top:3px;border-left:5px solid #94a3b8;border-top:3.5px solid transparent;border-bottom:3.5px solid transparent}
.vp .pill.on{border-color:${Wi};background:#effbf4;color:#0b7a43}
.vp .pill.on i{border-color:${Wi}}
.vp .pill.on i:after{border-left-color:${Wi}}
.vp .pill.press{transform:scale(.95)}
.vp .nav{position:absolute;left:58px;top:300px;width:190px;border-left:1.5px solid #e2e8f0;padding-left:0}
.vp .nav div{position:relative;padding:7px 0 7px 18px;font:500 15px/1.2 'Inter',sans-serif;color:#94a3b8}
.vp .nav div.on{color:#0f172a;font-weight:700}
.vp .nav div.on:before{content:'';position:absolute;left:-2px;top:7px;bottom:7px;width:3px;border-radius:2px;background:#0f172a}
.vp .nav div.sub{padding:4px 0 4px 30px;font:500 12.5px/1.2 'Inter',sans-serif;color:#64748b}
.vp .cards{position:absolute;left:1340px;top:290px;width:220px;display:flex;flex-direction:column;gap:12px}
.vp .card{background:rgba(255,255,255,.92);border:1px solid #e8edf3;border-radius:14px;padding:14px 16px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 6px 18px rgba(15,23,42,.05)}
.vp .card .k{font:600 11px/1 'Inter',sans-serif;letter-spacing:.6px;text-transform:uppercase;color:#64748b}
.vp .card .v{margin-top:8px;font:800 28px/1 'Inter',sans-serif;letter-spacing:-.5px;font-variant-numeric:tabular-nums}
.vp .card .v small{font-size:14px;font-weight:600;color:#64748b;margin-left:4px}
.vp .card svg{display:block;margin-top:8px}
.vp .bar{height:6px;border-radius:3px;background:#edf2f7;margin-top:10px;overflow:hidden}
.vp .bar b{display:block;height:100%;background:${Wi};border-radius:3px}
.vp .servos{display:flex;gap:6px;align-items:flex-end;height:46px;margin-top:10px}
.vp .servos b{flex:1;background:${Wi};border-radius:3px 3px 1px 1px;opacity:.9}
.vp .foot{position:absolute;left:262px;right:280px;top:852px;display:flex;align-items:center;gap:14px}
.vp .foot .st{height:28px;padding:0 12px;border-radius:14px;background:#effbf4;color:#0b7a43;font:600 12.5px/28px 'Inter',sans-serif;white-space:nowrap;display:flex;align-items:center;gap:7px}
.vp .foot .st b{width:7px;height:7px;border-radius:50%;background:${Wi};display:block}
.vp .foot .track{flex:1;height:3px;border-radius:2px;background:#e2e8f0;position:relative}
.vp .foot .track b{position:absolute;left:0;top:0;bottom:0;background:${Wi};border-radius:2px}
.vp .foot .tm{font:600 12.5px/1 'Inter',sans-serif;color:#64748b;font-variant-numeric:tabular-nums}
.vp svg.lines{position:absolute;left:0;top:0;width:1600px;height:900px;overflow:visible}
.vp .lab{position:absolute;padding:8px 12px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;box-shadow:0 4px 14px rgba(15,23,42,.08);white-space:nowrap}
.vp .lab b{display:block;font:700 13.5px/1.15 'Inter',sans-serif;color:#0f172a}
.vp .lab span{display:block;margin-top:3px;font:500 11.5px/1.1 'Inter',sans-serif;color:#64748b}
.vp .cur{position:absolute;left:0;top:0;width:26px;height:26px}
.vp .ring{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:2px solid ${Wi}}
`;var Iv=.405,vf="#17b865",yf={top:"#ffffff",mid:"#fcfefd",low:"#f0f6f2",shadow:"#b4c6bd"};function $u(i){let t={},e=(s,r=.4)=>{if(!s?.isColor)return;let o=Math.max(1,s.r,s.g,s.b);s.multiplyScalar(1/o),s.getHSL(t),(t.h<.15||t.h>.96)&&t.s>r&&s.setHSL(Iv,Math.min(.85,t.s),t.l),s.multiplyScalar(o)},n=new ve;i.traverse(s=>{let r=s.geometry?.attributes?.color;if(r&&!s.geometry.userData.tinted&&[].concat(s.material||[]).some(o=>o.vertexColors)){s.geometry.userData.tinted=!0;for(let o=0;o<r.count;o++)n.setRGB(r.getX(o),r.getY(o),r.getZ(o)),e(n),r.setXYZ(o,n.r,n.g,n.b);r.needsUpdate=!0}s.isLight&&!s.userData.tinted&&(s.userData.tinted=!0,e(s.color,.3));for(let o of[].concat(s.material||[])){let a=o.userData.tinted??={};for(let l of["color","emissive","attenuationColor"]){let h=o[l];!h?.isColor||a[l]?.equals(h)||(e(h),a[l]=h.clone())}let c=o.uniforms?.uColor?.value;c?.isColor&&!a.u?.equals(c)&&(e(c,.2),a.u=c.clone())}})}var qa=new tt;function Xi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qa.copy(t),qa[n]=0,qa.normalize();let l=.5*o/(o+a),h=1-qa.angleTo(i)/c;return Math.sign(qa[e])===1?h*l:a/(o+a)+l+l*(1-h)}var gr=class i extends Ai{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new tt,l=new tt,h=new tt(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,y=new tt,x=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:y.set(1,0,0),f[v+0]=Xi(y,l,"z","y",r,n),f[v+1]=1-Xi(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-Xi(y,l,"z","y",r,n),f[v+1]=1-Xi(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-Xi(y,l,"x","z",r,t),f[v+1]=Xi(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-Xi(y,l,"x","z",r,t),f[v+1]=1-Xi(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-Xi(y,l,"x","y",r,t),f[v+1]=1-Xi(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=Xi(y,l,"x","y",r,t),f[v+1]=1-Xi(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ro(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ve;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Mf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let m=Mf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Mf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?oi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new di(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Lv=new Float64Array(1),Db=new Int32Array(Lv.buffer);var gn=tt,Re=Math.PI/180,Ws={white:"#f4f2ee",orange:"#ff5a1f",graphite:"#2f3238",black:"#111214",steel:"#cdd1d6"};function Sf(){let i=e=>new ii(e),t=e=>new bn(e);return{shell:i({color:Ws.white,roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.05}),shellIn:i({color:"#dedad4",roughness:.6,metalness:0,clearcoat:.2,clearcoatRoughness:.4,side:ze}),orange:i({color:Ws.orange,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.08}),orangeFilm:i({color:Ws.orange,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.08,side:ze,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),graphite:t({color:Ws.graphite,roughness:.36,metalness:.72}),gunmetal:t({color:"#555a62",roughness:.28,metalness:.9}),black:i({color:Ws.black,roughness:.3,metalness:.15,clearcoat:.8,clearcoatRoughness:.12}),rubber:t({color:"#1b1c1f",roughness:.7,metalness:0}),steel:t({color:Ws.steel,roughness:.2,metalness:1}),lens:i({color:"#020203",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.4}),lensGlass:i({color:"#6f7277",roughness:0,metalness:0,transmission:1,thickness:0,ior:1.5,clearcoat:1,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:2.4}),amber:t({color:"#000000",emissive:"#ffa040",emissiveIntensity:4.5}),pcb:t({color:"#1b241f",roughness:.55,metalness:.1}),glass:i({color:"#ffffff",roughness:0,metalness:0,transmission:1,thickness:0,ior:1.3,specularIntensity:.6,clearcoat:.5,clearcoatRoughness:.02}),membrane:i({color:"#eef0f2",roughness:.38,metalness:0,transparent:!0,opacity:.3,depthWrite:!1,side:ze,clearcoat:1,clearcoatRoughness:.04,iridescence:.35,iridescenceIOR:1.3}),rim:i({color:"#e4e7ea",roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.55,depthWrite:!1}),vein:t({color:"#4a4d53",roughness:.5,metalness:.2,transparent:!0,opacity:.72}),veinCore:t({color:"#5a5d63",roughness:.5,metalness:.2}),led:t({color:"#000000",emissive:Ws.orange,emissiveIntensity:1.4}),orangeGlass:i({color:"#ff6a24",roughness:.12,metalness:0,transmission:.55,thickness:.2,ior:1.45,attenuationColor:"#ff4a10",attenuationDistance:.25,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.92})}}function xs(i,{a0:t=0,a1:e=Math.PI*2,segs:n=64,smooth:s=32}={}){let r=i.map(([p,v])=>[p,Math.max(0,v)]),o=0;for(let p=0;p<r.length;p++){let[v,M]=r[p],[_,E]=r[(p+1)%r.length];o+=v*E-_*M}o<0&&(r=r.reverse());let a=r.length,c=[];for(let p=0;p<a;p++){let[v,M]=r[p],[_,E]=r[(p+1)%a],S=Math.hypot(_-v,E-M)||1;c.push([(E-M)/S,-(_-v)/S])}let l=Math.cos(s*Re),h=(p,v)=>{let M=v===p?(p-1+a)%a:p,_=c[v],E=c[M];if(_[0]*E[0]+_[1]*E[1]<l)return _;let S=_[0]+E[0],g=_[1]+E[1],T=Math.hypot(S,g)||1;return[S/T,g/T]},u=Math.abs(e-t)>=Math.PI*2-1e-6,d=[],f=[],m=[],y=[];for(let p=0;p<=n;p++){let v=t+(e-t)*p/n;y.push([Math.cos(v),Math.sin(v)])}for(let p=0;p<a;p++){let v=p,M=(p+1)%a,[_,E]=r[v],[S,g]=r[M];if(Math.hypot(S-_,g-E)<1e-9)continue;let T=h(v,p),I=h(M,p),C=d.length/3;for(let F=0;F<=n;F++){let[P,N]=y[F];d.push(_,E*P,E*N,S,g*P,g*N),f.push(T[0],T[1]*P,T[1]*N,I[0],I[1]*P,I[1]*N)}for(let F=0;F<n;F++){let P=C+F*2,N=P+1,$=P+3,Z=P+2;m.push(P,N,$,P,$,Z)}}if(!u){let p=Ti.triangulateShape(r.map(([v,M])=>new jt(v,M)),[]);for(let[v,M]of[[t,!0],[e,!1]]){let _=Math.cos(v),E=Math.sin(v),S=0,g=M?E:-E,T=M?-_:_,I=d.length/3;for(let[C,F]of r)d.push(C,F*_,F*E),f.push(S,g,T);for(let C of p)M?m.push(I+C[0],I+C[2],I+C[1]):m.push(I+C[0],I+C[1],I+C[2])}}let x=new Ve;return x.setAttribute("position",new Ee(d,3)),x.setAttribute("normal",new Ee(f,3)),x.setIndex(m),x}function Dv(i,t,e,n,s=.01,r=3){let o=Math.min(s,(t-i)/2.01,(n-e)/2.01),a=[],c=(l,h,u)=>{for(let d=0;d<=r;d++){let f=u+d/r*(Math.PI/2);a.push([l+Math.cos(f)*o,h+Math.sin(f)*o])}};return c(t-o,e+o,-Math.PI/2),c(t-o,n-o,0),c(i+o,n-o,Math.PI/2),c(i+o,e+o,Math.PI),a}var qe=(i,t,e,n,s,r)=>xs(Dv(i,t,e,n,s),r);function vi(i,t,e,n,s=0,r=0){let o=new Ci;for(let l=0;l<i;l++){let h=l/i*Math.PI*2,u=Math.PI*2/i;[[e,h],[e,h+u*.18],[t,h+u*.32],[t,h+u*.6],[e,h+u*.74]].forEach(([f,m],y)=>l===0&&y===0?o.moveTo(f*Math.cos(m),f*Math.sin(m)):o.lineTo(f*Math.cos(m),f*Math.sin(m)))}if(o.closePath(),s){let l=new gi;l.absarc(0,0,s,0,Math.PI*2,!0),o.holes.push(l)}if(r){let l=(s+e)/2,h=Math.min((e-s)*.3,Math.PI*l/r*.55);for(let u=0;u<r;u++){let d=u/r*Math.PI*2,f=new gi;f.absarc(Math.cos(d)*l,Math.sin(d)*l,h,0,Math.PI*2,!0),o.holes.push(f)}}let a=Math.min(n*.18,(t-e)*.3),c=new Qi(o,{depth:n-a*2,bevelEnabled:!0,bevelThickness:a,bevelSize:a*.8,bevelSegments:1,curveSegments:10});return c.translate(0,0,-(n-a*2)/2),c}var Zu=(...i)=>vi(...i).rotateY(Math.PI/2),Sn=(i,t,e,n=.01)=>new gr(i,t,e,3,Math.min(n,i/2.01,t/2.01,e/2.01)),Xe=(i,t,e,n=32)=>new Ze(t,i,e,n).rotateZ(-Math.PI/2),sh=(i,t,e,n=32)=>new Ze(t,i,e,n).rotateX(Math.PI/2);function Di(i,t,e=64,n=10,s=!1){let r=i.map(o=>o.isVector3?o:new gn(...o));return new mn(new cn(r,s,"catmullrom",.5),e,t,n,s)}function Fr(i,t,e,n=48,s=14,r=1){let o=i.map(d=>d.isVector3?d:new gn(...d)),a=new cn(o,!1,"catmullrom",.5),c=new mn(a,n,1,s,!1),l=c.attributes.position,h=c.attributes.normal,u=new gn;for(let d=0;d<=n;d++){let f=d/n,m=e+(t-e)*Math.pow(1-f,r);a.getPointAt(f,u);for(let y=0;y<=s;y++){let x=d*(s+1)+y;l.setXYZ(x,u.x+h.getX(x)*m,u.y+h.getY(x)*m,u.z+h.getZ(x)*m)}}return l.needsUpdate=!0,c.computeVertexNormals(),c}function Ju(i,t,e,n,s=240){let r=[];for(let o=0;o<=s;o++){let a=o/s,c=a*e*Math.PI*2;r.push(new gn(a*n,Math.cos(c)*i,Math.sin(c)*i))}return new mn(new cn(r),s,t,8,!1)}var Ku=i=>Ro(i.map(t=>t.index?t.toNonIndexed():t).map(t=>{let e=new Ve;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}));function xt(i,t,e,n=0,s=0,r=0){let o=new Ce(t,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}function Co(i,t){return i.quaternion.setFromUnitVectors(new gn(1,0,0),t.clone().normalize()),i}var ye=tt,ju=Math.PI/180,Xs={white:"#f4f2ee",orange:"#ff5a1f",graphite:"#2f3238",black:"#111214",steel:"#cdd1d6"};function bf(){let i=e=>new ii(e),t=e=>new bn(e);return{shell:i({color:Xs.white,roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.05}),shellIn:i({color:"#dedad4",roughness:.6,metalness:0,clearcoat:.2,clearcoatRoughness:.4,side:ze}),orange:i({color:Xs.orange,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.08}),orangeFilm:i({color:Xs.orange,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.08,side:ze,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),graphite:t({color:Xs.graphite,roughness:.36,metalness:.72}),gunmetal:t({color:"#555a62",roughness:.28,metalness:.9}),black:i({color:Xs.black,roughness:.3,metalness:.15,clearcoat:.8,clearcoatRoughness:.12}),rubber:t({color:"#1b1c1f",roughness:.7,metalness:0}),steel:t({color:Xs.steel,roughness:.2,metalness:1}),lens:i({color:"#020203",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.4}),lensGlass:i({color:"#6f7277",roughness:0,metalness:0,transmission:1,thickness:0,ior:1.5,clearcoat:1,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:2.4}),amber:t({color:"#000000",emissive:"#ffa040",emissiveIntensity:4.5}),pcb:t({color:"#1b241f",roughness:.55,metalness:.1}),glass:i({color:"#ffffff",roughness:0,metalness:0,transmission:1,thickness:0,ior:1.3,specularIntensity:.6,clearcoat:.5,clearcoatRoughness:.02}),membrane:i({color:"#eef0f2",roughness:.38,metalness:0,transparent:!0,opacity:.3,depthWrite:!1,side:ze,clearcoat:1,clearcoatRoughness:.04,iridescence:.35,iridescenceIOR:1.3}),rim:i({color:"#e4e7ea",roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.55,depthWrite:!1}),vein:t({color:"#4a4d53",roughness:.5,metalness:.2,transparent:!0,opacity:.72}),veinCore:t({color:"#5a5d63",roughness:.5,metalness:.2}),led:t({color:"#000000",emissive:Xs.orange,emissiveIntensity:1.4})}}function xr(i,{a0:t=0,a1:e=Math.PI*2,segs:n=64,smooth:s=32}={}){let r=i.map(([p,v])=>[p,Math.max(0,v)]),o=0;for(let p=0;p<r.length;p++){let[v,M]=r[p],[_,E]=r[(p+1)%r.length];o+=v*E-_*M}o<0&&(r=r.reverse());let a=r.length,c=[];for(let p=0;p<a;p++){let[v,M]=r[p],[_,E]=r[(p+1)%a],S=Math.hypot(_-v,E-M)||1;c.push([(E-M)/S,-(_-v)/S])}let l=Math.cos(s*ju),h=(p,v)=>{let M=v===p?(p-1+a)%a:p,_=c[v],E=c[M];if(_[0]*E[0]+_[1]*E[1]<l)return _;let S=_[0]+E[0],g=_[1]+E[1],T=Math.hypot(S,g)||1;return[S/T,g/T]},u=Math.abs(e-t)>=Math.PI*2-1e-6,d=[],f=[],m=[],y=[];for(let p=0;p<=n;p++){let v=t+(e-t)*p/n;y.push([Math.cos(v),Math.sin(v)])}for(let p=0;p<a;p++){let v=p,M=(p+1)%a,[_,E]=r[v],[S,g]=r[M];if(Math.hypot(S-_,g-E)<1e-9)continue;let T=h(v,p),I=h(M,p),C=d.length/3;for(let F=0;F<=n;F++){let[P,N]=y[F];d.push(_,E*P,E*N,S,g*P,g*N),f.push(T[0],T[1]*P,T[1]*N,I[0],I[1]*P,I[1]*N)}for(let F=0;F<n;F++){let P=C+F*2,N=P+1,$=P+3,Z=P+2;m.push(P,N,$,P,$,Z)}}if(!u){let p=Ti.triangulateShape(r.map(([v,M])=>new jt(v,M)),[]);for(let[v,M]of[[t,!0],[e,!1]]){let _=Math.cos(v),E=Math.sin(v),S=0,g=M?E:-E,T=M?-_:_,I=d.length/3;for(let[C,F]of r)d.push(C,F*_,F*E),f.push(S,g,T);for(let C of p)M?m.push(I+C[0],I+C[2],I+C[1]):m.push(I+C[0],I+C[1],I+C[2])}}let x=new Ve;return x.setAttribute("position",new Ee(d,3)),x.setAttribute("normal",new Ee(f,3)),x.setIndex(m),x}function Nv(i,t,e,n,s=.01,r=3){let o=Math.min(s,(t-i)/2.01,(n-e)/2.01),a=[],c=(l,h,u)=>{for(let d=0;d<=r;d++){let f=u+d/r*(Math.PI/2);a.push([l+Math.cos(f)*o,h+Math.sin(f)*o])}};return c(t-o,e+o,-Math.PI/2),c(t-o,n-o,0),c(i+o,n-o,Math.PI/2),c(i+o,e+o,Math.PI),a}var Tn=(i,t,e,n,s,r)=>xr(Nv(i,t,e,n,s),r);function Uv(i,t,e,n=32){let s=[[i,0]];for(let r=0;r<=n;r++){let o=r/n;s.push([i+(t-i)*o,e(o)])}return s.push([t,0]),s}var Qu=(i,t,e,n,s)=>xr(Uv(i,t,e,s),n);function Or(i,t,e,n,s=0,r=0){let o=new Ci;for(let l=0;l<i;l++){let h=l/i*Math.PI*2,u=Math.PI*2/i;[[e,h],[e,h+u*.18],[t,h+u*.32],[t,h+u*.6],[e,h+u*.74]].forEach(([f,m],y)=>l===0&&y===0?o.moveTo(f*Math.cos(m),f*Math.sin(m)):o.lineTo(f*Math.cos(m),f*Math.sin(m)))}if(o.closePath(),s){let l=new gi;l.absarc(0,0,s,0,Math.PI*2,!0),o.holes.push(l)}if(r){let l=(s+e)/2,h=Math.min((e-s)*.3,Math.PI*l/r*.55);for(let u=0;u<r;u++){let d=u/r*Math.PI*2,f=new gi;f.absarc(Math.cos(d)*l,Math.sin(d)*l,h,0,Math.PI*2,!0),o.holes.push(f)}}let a=Math.min(n*.18,(t-e)*.3),c=new Qi(o,{depth:n-a*2,bevelEnabled:!0,bevelThickness:a,bevelSize:a*.8,bevelSegments:1,curveSegments:10});return c.translate(0,0,-(n-a*2)/2),c}var wf=(...i)=>Or(...i).rotateY(Math.PI/2),Ni=(i,t,e,n=.01)=>new gr(i,t,e,3,Math.min(n,i/2.01,t/2.01,e/2.01)),hn=(i,t,e,n=32)=>new Ze(t,i,e,n).rotateZ(-Math.PI/2),Vn=(i,t,e,n=32)=>new Ze(t,i,e,n).rotateX(Math.PI/2);function Kn(i,t,e=64,n=10,s=!1){let r=i.map(o=>o.isVector3?o:new ye(...o));return new mn(new cn(r,s,"catmullrom",.5),e,t,n,s)}function t0(i,t,e,n,s=240){let r=[];for(let o=0;o<=s;o++){let a=o/s,c=a*e*Math.PI*2;r.push(new ye(a*n,Math.cos(c)*i,Math.sin(c)*i))}return new mn(new cn(r),s,t,8,!1)}var yi=i=>Ro(i.map(t=>t.index?t.toNonIndexed():t).map(t=>{let e=new Ve;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}));function qt(i,t,e,n=0,s=0,r=0){let o=new Ce(t,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}function _s(i,t){return i.quaternion.setFromUnitVectors(new ye(1,0,0),t.clone().normalize()),i}function Ef(i,t,e,n){let s=new rr(t,e,n.length);return n.forEach((r,o)=>s.setMatrixAt(o,r)),s.castShadow=!0,s.receiveShadow=!0,i.add(s),s}function is(i,t,e,n=48,s=14,r=1){let o=i.map(d=>d.isVector3?d:new ye(...d)),a=new cn(o,!1,"catmullrom",.5),c=new mn(a,n,1,s,!1),l=c.attributes.position,h=c.attributes.normal,u=new ye;for(let d=0;d<=n;d++){let f=d/n,m=e+(t-e)*Math.pow(1-f,r);a.getPointAt(f,u);for(let y=0;y<=s;y++){let x=d*(s+1)+y;l.setXYZ(x,u.x+h.getX(x)*m,u.y+h.getY(x)*m,u.z+h.getZ(x)*m)}}return l.needsUpdate=!0,c.computeVertexNormals(),c}function rh(i,[t,e],[n,s],r,o,a,c=null,l=.55){let h=[],u=[];for(let L=0;L<=o;L++)for(let ct=0;ct<=a;ct++){let q=t+(e-t)*L/o,ot=n+(s-n)*ct/a,At=i(q,ot),wt=c?c(At):null;if(!wt){let re=i(q+1e-4,ot).sub(i(q-1e-4,ot)),dt=i(q,ot+1e-4).sub(i(q,ot-1e-4));wt=new ye().crossVectors(re,dt).normalize()}h.push(At),u.push(wt)}let f=(L,ct)=>L*(a+1)+ct,m=Math.max(0,Math.floor(o/2)-(o>1,0)),y=Math.floor(a/2),x=Math.min(m,o-1),p=Math.min(y,a-1),M=new ye().crossVectors(h[f(x+1,p)].clone().sub(h[f(x,p)]),h[f(x,p+1)].clone().sub(h[f(x,p)])).dot(u[f(x,p)])>0,_=u.map(L=>L.clone()),E=(L,ct,q)=>_[f(L,ct)].addScaledVector(q.normalize(),l).normalize();if(l>0){for(let L=0;L<=o;L++)E(L,0,h[f(L,0)].clone().sub(h[f(L,1)])),E(L,a,h[f(L,a)].clone().sub(h[f(L,a-1)]));for(let L=0;L<=a;L++)E(0,L,h[f(0,L)].clone().sub(h[f(1,L)])),E(o,L,h[f(o,L)].clone().sub(h[f(o-1,L)]))}let S=[],g=[],T=[],I=L=>(L+1)*(a+1);for(let L=0;L<h.length;L++)S.push(h[L].x,h[L].y,h[L].z),g.push(_[L].x,_[L].y,_[L].z);for(let L=0;L<h.length;L++)S.push(h[L].x-u[L].x*r,h[L].y-u[L].y*r,h[L].z-u[L].z*r),g.push(-u[L].x,-u[L].y,-u[L].z);let C=I(o);for(let L=0;L<o;L++)for(let ct=0;ct<a;ct++){let q=f(L,ct),ot=f(L+1,ct),At=f(L,ct+1),wt=f(L+1,ct+1);M?T.push(q,ot,At,At,ot,wt,C+q,C+At,C+ot,C+At,C+wt,C+ot):T.push(q,At,ot,At,wt,ot,C+q,C+ot,C+At,C+At,C+ot,C+wt)}let F=new Ve;F.setAttribute("position",new Ee(S,3)),F.setAttribute("normal",new Ee(g,3)),F.setIndex(T);let P=[],N=(L,ct)=>{for(let q=0;q<L.length-1;q++){let[ot,At]=[L[q],L[q+1]],wt=h[ot],re=h[At];if(wt.distanceTo(re)<1e-7)continue;let dt=wt.clone().addScaledVector(u[ot],-r),Gt=re.clone().addScaledVector(u[At],-r),oe=new ye().crossVectors(re.clone().sub(wt),dt.clone().sub(wt)).dot(ct(q))>0?[wt,re,dt,re,Gt,dt]:[wt,dt,re,re,dt,Gt];for(let Kt of oe)P.push(Kt.x,Kt.y,Kt.z)}},$=L=>[...Array(o+1).keys()].map(ct=>f(ct,L)),Z=L=>[...Array(a+1).keys()].map(ct=>f(L,ct));N($(0),L=>h[f(L,0)].clone().sub(h[f(L,1)])),N($(a),L=>h[f(L,a)].clone().sub(h[f(L,a-1)])),N(Z(0),L=>h[f(0,L)].clone().sub(h[f(1,L)])),N(Z(o),L=>h[f(o,L)].clone().sub(h[f(o-1,L)]));let et=new Ve;return et.setAttribute("position",new Ee(P,3)),et.computeVertexNormals(),P.length?yi([F,et]):F}var Pe=tt,ss=Math.PI/180,qs={white:"#f4f2ee",orange:"#ff5a1f",graphite:"#2f3238",black:"#111214",steel:"#cdd1d6"};function Tf(){let i=e=>new ii(e),t=e=>new bn(e);return{shell:i({color:qs.white,roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.05}),shellIn:i({color:"#dedad4",roughness:.6,metalness:0,clearcoat:.2,clearcoatRoughness:.4,side:ze}),orange:i({color:qs.orange,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.08}),orangeFilm:i({color:qs.orange,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.08,side:ze,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),graphite:t({color:qs.graphite,roughness:.36,metalness:.72}),gunmetal:t({color:"#555a62",roughness:.28,metalness:.9}),black:i({color:qs.black,roughness:.3,metalness:.15,clearcoat:.8,clearcoatRoughness:.12}),rubber:t({color:"#1b1c1f",roughness:.7,metalness:0}),steel:t({color:qs.steel,roughness:.2,metalness:1}),lens:i({color:"#020203",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.4}),lensGlass:i({color:"#6f7277",roughness:0,metalness:0,transmission:1,thickness:0,ior:1.5,clearcoat:1,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:2.4}),amber:t({color:"#000000",emissive:"#ffa040",emissiveIntensity:4.5}),pcb:t({color:"#1b241f",roughness:.55,metalness:.1}),glass:i({color:"#ffffff",roughness:0,metalness:0,transmission:1,thickness:0,ior:1.3,specularIntensity:.6,clearcoat:.5,clearcoatRoughness:.02}),membrane:i({color:"#eef0f2",roughness:.38,metalness:0,transparent:!0,opacity:.3,depthWrite:!1,side:ze,clearcoat:1,clearcoatRoughness:.04,iridescence:.35,iridescenceIOR:1.3}),rim:i({color:"#e4e7ea",roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.55,depthWrite:!1}),vein:t({color:"#4a4d53",roughness:.5,metalness:.2,transparent:!0,opacity:.72}),veinCore:t({color:"#5a5d63",roughness:.5,metalness:.2}),led:t({color:"#000000",emissive:qs.orange,emissiveIntensity:1.4}),glow:t({color:"#000000",emissive:"#ff6a1c",emissiveIntensity:1.9}),sting:i({color:"#fff0e2",roughness:.04,metalness:0,transmission:1,thickness:.035,ior:1.3,attenuationColor:"#ffb27a",attenuationDistance:1.4,specularIntensity:1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),stingRim:new nn({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new ve("#7c5236")},uK:{value:.85}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uColor; uniform float uK; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0); gl_FragColor = vec4(uColor, f * uK); }"}),stingCore:t({color:"#000000",emissive:"#ff7424",emissiveIntensity:2})}}function Po(i,{a0:t=0,a1:e=Math.PI*2,segs:n=64,smooth:s=32}={}){let r=i.map(([p,v])=>[p,Math.max(0,v)]),o=0;for(let p=0;p<r.length;p++){let[v,M]=r[p],[_,E]=r[(p+1)%r.length];o+=v*E-_*M}o<0&&(r=r.reverse());let a=r.length,c=[];for(let p=0;p<a;p++){let[v,M]=r[p],[_,E]=r[(p+1)%a],S=Math.hypot(_-v,E-M)||1;c.push([(E-M)/S,-(_-v)/S])}let l=Math.cos(s*ss),h=(p,v)=>{let M=v===p?(p-1+a)%a:p,_=c[v],E=c[M];if(_[0]*E[0]+_[1]*E[1]<l)return _;let S=_[0]+E[0],g=_[1]+E[1],T=Math.hypot(S,g)||1;return[S/T,g/T]},u=Math.abs(e-t)>=Math.PI*2-1e-6,d=[],f=[],m=[],y=[];for(let p=0;p<=n;p++){let v=t+(e-t)*p/n;y.push([Math.cos(v),Math.sin(v)])}for(let p=0;p<a;p++){let v=p,M=(p+1)%a,[_,E]=r[v],[S,g]=r[M];if(Math.hypot(S-_,g-E)<1e-9)continue;let T=h(v,p),I=h(M,p),C=d.length/3;for(let F=0;F<=n;F++){let[P,N]=y[F];d.push(_,E*P,E*N,S,g*P,g*N),f.push(T[0],T[1]*P,T[1]*N,I[0],I[1]*P,I[1]*N)}for(let F=0;F<n;F++){let P=C+F*2,N=P+1,$=P+3,Z=P+2;m.push(P,N,$,P,$,Z)}}if(!u){let p=Ti.triangulateShape(r.map(([v,M])=>new jt(v,M)),[]);for(let[v,M]of[[t,!0],[e,!1]]){let _=Math.cos(v),E=Math.sin(v),S=0,g=M?E:-E,T=M?-_:_,I=d.length/3;for(let[C,F]of r)d.push(C,F*_,F*E),f.push(S,g,T);for(let C of p)M?m.push(I+C[0],I+C[2],I+C[1]):m.push(I+C[0],I+C[1],I+C[2])}}let x=new Ve;return x.setAttribute("position",new Ee(d,3)),x.setAttribute("normal",new Ee(f,3)),x.setIndex(m),x}function Fv(i,t,e,n,s=.01,r=3){let o=Math.min(s,(t-i)/2.01,(n-e)/2.01),a=[],c=(l,h,u)=>{for(let d=0;d<=r;d++){let f=u+d/r*(Math.PI/2);a.push([l+Math.cos(f)*o,h+Math.sin(f)*o])}};return c(t-o,e+o,-Math.PI/2),c(t-o,n-o,0),c(i+o,n-o,Math.PI/2),c(i+o,e+o,Math.PI),a}var on=(i,t,e,n,s,r)=>Po(Fv(i,t,e,n,s),r);function Ov(i,t,e,n,s=24){let r=[],o=[];for(let a=0;a<=s;a++){let c=e+(n-e)*a/s;r.push([i*Math.cos(c),i*Math.sin(c)]),o.push([(i-t)*Math.cos(c),(i-t)*Math.sin(c)])}return[...r,...o.reverse()]}var Ys=(i,t,e,n,s)=>Po(Ov(i,t,e,n),s);function Bv(i,t,e,n=32){let s=[[i,0]];for(let r=0;r<=n;r++){let o=r/n;s.push([i+(t-i)*o,e(o)])}return s.push([t,0]),s}var vs=(i,t,e,n,s)=>Po(Bv(i,t,e,s),n),Io=(i,t,e=.12)=>n=>{let s=i+(t-i)*n,r=Math.min(n,1-n)/e;return r>=1?s:s*Math.sqrt(Math.max(0,1-(1-r)*(1-r)))};function _r(i,t,e,n,s=0,r=0){let o=new Ci;for(let l=0;l<i;l++){let h=l/i*Math.PI*2,u=Math.PI*2/i;[[e,h],[e,h+u*.18],[t,h+u*.32],[t,h+u*.6],[e,h+u*.74]].forEach(([f,m],y)=>l===0&&y===0?o.moveTo(f*Math.cos(m),f*Math.sin(m)):o.lineTo(f*Math.cos(m),f*Math.sin(m)))}if(o.closePath(),s){let l=new gi;l.absarc(0,0,s,0,Math.PI*2,!0),o.holes.push(l)}if(r){let l=(s+e)/2,h=Math.min((e-s)*.3,Math.PI*l/r*.55);for(let u=0;u<r;u++){let d=u/r*Math.PI*2,f=new gi;f.absarc(Math.cos(d)*l,Math.sin(d)*l,h,0,Math.PI*2,!0),o.holes.push(f)}}let a=Math.min(n*.18,(t-e)*.3),c=new Qi(o,{depth:n-a*2,bevelEnabled:!0,bevelThickness:a,bevelSize:a*.8,bevelSegments:1,curveSegments:10});return c.translate(0,0,-(n-a*2)/2),c}var Lo=(...i)=>_r(...i).rotateY(Math.PI/2),Ye=(i,t,e,n=.01)=>new gr(i,t,e,3,Math.min(n,i/2.01,t/2.01,e/2.01)),Je=(i,t,e,n=32)=>new Ze(t,i,e,n).rotateZ(-Math.PI/2),rs=(i,t,e,n=32)=>new Ze(t,i,e,n).rotateX(Math.PI/2);function Br(i,t,e=64,n=10,s=!1){let r=i.map(o=>o.isVector3?o:new Pe(...o));return new mn(new cn(r,s,"catmullrom",.5),e,t,n,s)}var oh=i=>Ro(i.map(t=>t.index?t.toNonIndexed():t).map(t=>{let e=new Ve;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}));function yt(i,t,e,n=0,s=0,r=0){let o=new Ce(t,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}function $s(i,t){return i.quaternion.setFromUnitVectors(new Pe(1,0,0),t.clone().normalize()),i}function zr(i,t,e,n){let s=new rr(t,e,n.length);return n.forEach((r,o)=>s.setMatrixAt(o,r)),s.castShadow=!0,s.receiveShadow=!0,i.add(s),s}var Af={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zv=new Ii(-1,1,1,-1,0,1),e0=class extends Ve{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},kv=new e0,qi=class{constructor(t){this._mesh=new Ce(kv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,zv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ah=class extends zn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof nn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vs.clone(t.uniforms),this.material=new nn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ya=class extends zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ch=class extends zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vr=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new jt);this._width=n.width,this._height=n.height,e=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ah(Af),this.copyPass.material.blending=zs,this.timer=new Ea}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(o instanceof Ya?n=!0:o instanceof ch&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yi=class extends zn{constructor(){super(),this.needsSwap=!1,this.enabled=!1}updateGtaoMaterial(){}updatePdMaterial(){}render(){}};Yi.OUTPUT={Default:0};var $a={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yr=class extends zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vs.clone($a.uniforms),this.material=new yo({name:$a.name,uniforms:this.uniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader}),this._fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ra?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===La?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ts&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mr=class extends zn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Rf=new Fn,lh=new tt,Do=class extends wa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ee(t,3)),this.setAttribute("uv",new Ee(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new ur(e,6,1);this.setAttribute("instanceStart",new Gi(s,3,0)),this.setAttribute("instanceEnd",new Gi(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new ur(e,6,1);this.setAttribute("instanceColorStart",new Gi(s,3,0)),this.setAttribute("instanceColorEnd",new Gi(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ya(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Rf.setFromBufferAttribute(e),this.boundingBox.union(Rf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)lh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(lh)),lh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(lh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};_e.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new jt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ai.line={uniforms:Vs.merge([_e.common,_e.fog,_e.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ci=class extends nn{constructor(t){super({type:"LineMaterial",uniforms:Vs.clone(ai.line.uniforms),vertexShader:ai.line.vertexShader,fragmentShader:ai.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var n0=new tn,Cf=new tt,Pf=new tt,Wn=new tn,Xn=new tn,ys=new tn,i0=new tt,s0=new fe,qn=new Ir,If=new tt,hh=new Fn,uh=new mi,Ms=new tn,Ss,kr;function Lf(i,t,e){return Ms.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Ms.multiplyScalar(1/Ms.w),Ms.x=kr/e.width,Ms.y=kr/e.height,Ms.applyMatrix4(i.projectionMatrixInverse),Ms.multiplyScalar(1/Ms.w),Math.abs(Math.max(Ms.x,Ms.y))}function Hv(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){qn.start.fromBufferAttribute(s,a),qn.end.fromBufferAttribute(r,a),qn.applyMatrix4(e);let l=new tt,h=new tt;Ss.distanceSqToSegment(qn.start,qn.end,h,l),h.distanceTo(l)<kr*.5&&t.push({point:h,pointOnLine:l,distance:Ss.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function Gv(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),u=-t.near;Ss.at(1,ys),ys.w=1,ys.applyMatrix4(t.matrixWorldInverse),ys.applyMatrix4(n),ys.multiplyScalar(1/ys.w),ys.x*=r.x/2,ys.y*=r.y/2,ys.z=0,i0.copy(ys),s0.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(Wn.fromBufferAttribute(c,d),Xn.fromBufferAttribute(l,d),Wn.w=1,Xn.w=1,Wn.applyMatrix4(s0),Xn.applyMatrix4(s0),Wn.z>u&&Xn.z>u)continue;if(Wn.z>u){let M=Wn.z-Xn.z,_=(Wn.z-u)/M;Wn.lerp(Xn,_)}else if(Xn.z>u){let M=Xn.z-Wn.z,_=(Xn.z-u)/M;Xn.lerp(Wn,_)}Wn.applyMatrix4(n),Xn.applyMatrix4(n),Wn.multiplyScalar(1/Wn.w),Xn.multiplyScalar(1/Xn.w),Wn.x*=r.x/2,Wn.y*=r.y/2,Xn.x*=r.x/2,Xn.y*=r.y/2,qn.start.copy(Wn),qn.start.z=0,qn.end.copy(Xn),qn.end.z=0;let y=qn.closestPointToPointParameter(i0,!0);qn.at(y,If);let x=Kl.lerp(Wn.z,Xn.z,y),p=x>=-1&&x<=1,v=i0.distanceTo(If)<kr*.5;if(p&&v){qn.start.fromBufferAttribute(c,d),qn.end.fromBufferAttribute(l,d),qn.start.applyMatrix4(o),qn.end.applyMatrix4(o);let M=new tt,_=new tt;Ss.distanceSqToSegment(qn.start,qn.end,_,M),e.push({point:_,pointOnLine:M,distance:Ss.origin.distanceTo(_),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var dh=class extends Ce{constructor(t=new Do,e=new ci({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)Cf.fromBufferAttribute(e,o),Pf.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Cf.distanceTo(Pf);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let o=new ur(s,2,1);t.setAttribute("instanceDistanceStart",new Gi(o,1,0)),t.setAttribute("instanceDistanceEnd",new Gi(o,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ss=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;kr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),uh.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=kr*.5;else{let u=Math.max(s.near,uh.distanceToPoint(Ss.origin));l=Lf(s,u,c.resolution)}if(uh.radius+=l,Ss.intersectsSphere(uh)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),hh.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=kr*.5;else{let u=Math.max(s.near,hh.distanceToPoint(Ss.origin));h=Lf(s,u,c.resolution)}hh.expandByScalar(h),Ss.intersectsBox(hh)!==!1&&(n?Hv(this,e):Gv(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(n0),this.material.uniforms.resolution.value.set(n0.z,n0.w))}};var Ui=class extends Do{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var os=class extends dh{constructor(t=new Ui,e=new ci({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var li=i=>{let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}};var An=tt,Df="#8a8178";function Nf({centre:i=[.05,.1,0],seed:t=5,scale:e=1}={}){let n=li(t),s=new Ae,r=[],o=new An(...i),a=M=>{let _=Math.abs(M.y)<.9?new An(0,1,0):new An(1,0,0),E=new An().crossVectors(_,M).normalize();return[E,new An().crossVectors(M,E)]},c=(M,_,E,S)=>{let[g,T]=a(E.clone().normalize());return M.clone().addScaledVector(g,Math.cos(S)*_).addScaledVector(T,Math.sin(S)*_)},l=(M,_,E,S,g,{dashed:T=!1,width:I=1,opacity:C=.5,dash:F=.045}={})=>{let P=Math.max(24,Math.round(Math.abs(g-S)*_*60)),N=[];for(let L=0;L<=P;L++){let ct=c(M,_,E,S+(g-S)*L/P);N.push(ct.x,ct.y,ct.z)}let $=new Ui;$.setPositions(N);let Z=new ci({color:Df,linewidth:I,transparent:!0,opacity:C,dashed:T,dashSize:F,gapSize:F*.8,depthWrite:!1,worldUnits:!1}),et=new os($,Z);return et.computeLineDistances(),et.renderOrder=4,s.add(et),r.push({m:Z,width:I,opacity:C}),et},h=(M,_,E={})=>{let S=new Ui;S.setPositions([M.x,M.y,M.z,_.x,_.y,_.z]);let g=new ci({color:Df,linewidth:E.width??1,transparent:!0,opacity:E.opacity??.45,dashed:!!E.dashed,dashSize:.04,gapSize:.035,depthWrite:!1}),T=new os(S,g);T.computeLineDistances(),T.renderOrder=4,s.add(T),r.push({m:g,width:E.width??1,opacity:E.opacity??.45})},u=[[2.75,new An(.35,.25,1),[[.15,1.9],[2.4,3.5],[4.1,5.6]],!1,1,.42],[2.05,new An(.1,1,.3),[[0,Math.PI*2]],!0,1,.45],[1.35,new An(1,.15,.05),[[.3,2.6],[3.3,5.5]],!1,1.1,.5],[3.45,new An(.55,.75,.35),[[.6,2.2],[3.6,4.6]],!1,.9,.32],[1.7,new An(-.4,.3,1),[[0,Math.PI*2]],!0,.9,.36],[2.35,new An(.9,-.2,.4),[[1,2.9],[4.2,5.9]],!1,.9,.34]];for(let M of u)M[0]*=e;let d=[];for(let[M,_,E,S,g,T]of u){for(let[I,C]of E)l(o,M,_,I,C,{dashed:S,width:g,opacity:T});d.push([M,_,E])}l(new An(1.3,.2,0),.55,new An(.75,.25,.6),0,Math.PI*2,{dashed:!0,width:.9,opacity:.4,dash:.03}),l(new An(-.4,1.7,0),.8,new An(-.3,.2,1),.4,4.6,{width:.9,opacity:.38});let f=[],m=new Ae;s.add(m);let y=new Ke(1,10,8),x=new an({color:"#5d5751",transparent:!0,opacity:.75,depthWrite:!1}),p=new Os(.62,1,28),v=new an({color:"#6e675f",transparent:!0,opacity:.7,depthWrite:!1,side:ze});for(let[M,_,E]of d)for(let[S,g]of E){let T=Math.max(1,Math.round((g-S)*1.6));for(let I=0;I<T;I++){let C=S+(g-S)*n(),F=c(o,M,_,C);if(n()<.6){let P=new Ce(y,x);P.position.copy(F),P.scale.setScalar(.009+n()*.012),P.renderOrder=5,s.add(P),f.push(P)}else{let P=new Ce(p,v);P.position.copy(F),P.scale.setScalar(.022+n()*.016),P.renderOrder=5,m.add(P)}if(n()<.35){let P=c(o,M*1.04,_,C),N=c(o,M*.96,_,C);h(P,N,{width:1,opacity:.5})}}}for(let[M,_]of[[new An(1.4,.3,.2),new An(2.6,1.2,.5)],[new An(-.8,.2,.4),new An(-2.2,0,1.2)],[new An(.2,.6,-.3),new An(.6,2.2,-.8)]])h(M,_,{dashed:!0,width:.9,opacity:.38});return{group:s,resize(M,_,E){for(let S of r)S.m.resolution.set(M,_),S.m.linewidth=S.width*E},update(M,_={}){let E=_.guides??1;s.userData.show=E>.001,s.visible=s.userData.show;for(let S of r)S.m.opacity=Math.min(1,S.opacity*1.1*E);x.opacity=.75*E,v.opacity=.7*E;for(let S of m.children)S.quaternion.copy(M.quaternion)}}}var Zs=tt,No={top:"#fefcf8",mid:"#fcf9f3",low:"#f5efe7",shadow:"#c9bcae"},bs=.8;Ue.tonemapping_pars_fragment=Ue.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float p = max( color.r, max( color.g, color.b ) );
    if ( p <= ${bs.toFixed(2)} ) return color;
    float np = ${bs.toFixed(2)} + ${(1-bs).toFixed(2)} * ( 1.0 - exp( -( p - ${bs.toFixed(2)} ) / ${(1-bs).toFixed(2)} ) );
    return color * ( np / p );
  }`);var Uf=1,Za=4.6,Ff=`varying vec3 vW;
  void main(){
  #ifdef SCREEN
    vW = vec3(0.0); gl_Position = vec4(position.xy, 0.99999, 1.0);
  #else
    vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
  #endif
  }`,Of=`uniform vec3 uTop, uMid, uLow, uTint; uniform vec2 uRes;
  uniform sampler2D tSoft, tNear; uniform mat4 uVP; uniform float uSoft, uNear;
  varying vec3 vW;
  vec3 paper(float y){ return y > 0.42 ? mix(uMid, uTop, smoothstep(0.42, 1.0, y)) : mix(uLow, uMid, smoothstep(0.0, 0.42, y)); }
  // the inverse of the tone curve's shoulder: what to write so the output lands on c
  vec3 untone(vec3 c){
    float p = max(c.r, max(c.g, c.b));
    if (p <= ${bs.toFixed(2)}) return c;
    float pin = ${bs.toFixed(2)} - ${(1-bs).toFixed(2)} * log(max(1e-4, 1.0 - (p - ${bs.toFixed(2)}) / ${(1-bs).toFixed(2)}));
    return c * (pin / p);
  }
  float tap(sampler2D t, vec3 w){
    vec4 c = uVP * vec4(w, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
    vec2 e = smoothstep(0.0, 0.08, uv) * smoothstep(0.0, 0.08, 1.0 - uv);
    return texture2D(t, uv).r * e.x * e.y;
  }
  void main(){
    vec3 c = paper(gl_FragCoord.y / uRes.y);
  #ifndef SCREEN
    float s = clamp(tap(tSoft, vW) * uSoft + tap(tNear, vW) * uNear, 0.0, 1.0);
    c = mix(c, c * uTint, s);
  #endif
    gl_FragColor = vec4(untone(c), 1.0);
  }`,Vv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Wv=`uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
  void main(){
    float w[5]; w[0] = 0.2270270270; w[1] = 0.1945945946; w[2] = 0.1216216216; w[3] = 0.0540540541; w[4] = 0.0162162162;
    vec4 c = texture2D(tSrc, vUv) * w[0];
    for (int i = 1; i < 5; i++) { c += texture2D(tSrc, vUv + uDir * float(i)) * w[i]; c += texture2D(tSrc, vUv - uDir * float(i)) * w[i]; }
    gl_FragColor = c;
  }`,Xv="varying float vH; uniform float uFloor; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vH = w.y - uFloor; gl_Position = projectionMatrix * viewMatrix * w; }",qv="varying float vH; uniform float uFar, uBase; void main(){ float k = 1.0 - clamp(vH / uFar, 0.0, 1.0); gl_FragColor = vec4(uBase + (1.0 - uBase) * k * k, 0.0, 0.0, 1.0); }";function Bf({canvas:i,floorY:t=-1.55,guides:e={}}){let n=new mr({canvas:i,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.toneMapping=ts,n.toneMappingExposure=1,n.outputColorSpace=Un,n.shadowMap.enabled=!0,n.shadowMap.type=Vi;let s=new ei,r=new In(30,16/9,.05,80),o=new vr(n,new pn(4,4,{type:wn,samples:8}));o.addPass(new Mr(s,r));let a=new Yi(s,r,4,4);a.output=Yi.OUTPUT.Default,a.blendIntensity=1,a.updateGtaoMaterial({radius:.13,distanceExponent:1.6,thickness:.9,scale:1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),a.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});class c extends zn{constructor(St){super(),this.needsSwap=!1,this.fn=St}render(){this.fn()}}let l=[],h=[],u=Ht=>{for(let St of l)St.visible=Ht&&St.userData.show!==!1;for(let St of h)St.visible=Ht};o.addPass(new c(()=>u(!1))),o.addPass(a),o.addPass(new c(()=>u(!0))),o.addPass(new yr);{let Ht=new ei;Ht.background=new ve("#d8d4ce");let St=(Ft,mt,Rt,Tt,Vt=[1,.985,.96])=>{let Dt=new Ce(new Ln(Ft,mt),new an({color:new ve(...Vt).multiplyScalar(Tt),side:ze}));Dt.position.copy(Rt),Dt.lookAt(0,0,0),Ht.add(Dt)};St(16,10,new Zs(-4,16,6),3.2),St(3,16,new Zs(-15,4,8),2.6),St(3,16,new Zs(14,5,-6),2,[.96,.98,1]),St(20,3,new Zs(2,2,16),1.5),St(8,8,new Zs(10,2,12),1.1);let at=new Ce(new Fs(40,32),new an({color:"#e9e3da",side:ze}));at.rotation.x=-Math.PI/2,at.position.y=-3,Ht.add(at);let Mt=new Li(n);s.environment=Mt.fromScene(Ht,.025).texture,s.environmentIntensity=.62,Mt.dispose()}let d=new Zs(-.3,.86,.55).normalize(),f=new si("#fffaf3",3);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-Za,right:Za,top:Za,bottom:-Za,near:1,far:18}),f.shadow.mapSize.set(4096,4096),f.shadow.radius=6,f.shadow.blurSamples=20,f.shadow.bias=-5e-4,f.shadow.normalBias=.01,s.add(f,f.target);let m=new si("#f2f6ff",1.1);m.position.set(3,3,-5),s.add(m);let y=new si("#fff6ec",.3);y.position.set(4,-1,5),s.add(y),s.add(new Bs("#ffffff","#d9cfc2",.32));let x=Ht=>new ve(Ht),p={uTop:{value:x(No.top)},uMid:{value:x(No.mid)},uLow:{value:x(No.low)},uTint:{value:x(No.shadow)},uRes:{value:new jt(1,1)},tSoft:{value:null},tNear:{value:null},uVP:{value:new fe},uSoft:{value:.42},uNear:{value:.55}},v=new Ce(new Ln(2,2),new nn({vertexShader:Ff,fragmentShader:Of,uniforms:p,defines:{SCREEN:""},depthWrite:!1,depthTest:!1}));v.frustumCulled=!1,v.renderOrder=-10,s.add(v);let M=new Ce(new Ln(200,200).rotateX(-Math.PI/2),new nn({vertexShader:Ff,fragmentShader:Of,uniforms:p,depthWrite:!1}));M.position.y=t,M.renderOrder=-9,s.add(M),l.push(v,M);let _=512,E=Za+.8,S=()=>new pn(_,_,{type:wn}),g=[S(),S()],T=[S(),S()];p.tSoft.value=g[0].texture,p.tNear.value=T[0].texture;let I=new Ii(-E,E,E,-E,0,6);I.up.set(0,0,-1),I.layers.set(Uf);let C={uFloor:{value:t},uFar:{value:1.6},uBase:{value:1}},F=new nn({vertexShader:Xv,fragmentShader:qv,uniforms:C,side:ze}),P=new nn({vertexShader:Vv,fragmentShader:Wv,uniforms:{tSrc:{value:null},uDir:{value:new jt}},depthTest:!1,depthWrite:!1}),N=new qi(P),$=([Ht,St],at,Mt)=>{for(let Ft=0;Ft<Mt;Ft++)P.uniforms.tSrc.value=Ht.texture,P.uniforms.uDir.value.set(at/_,0),n.setRenderTarget(St),N.render(n),P.uniforms.tSrc.value=St.texture,P.uniforms.uDir.value.set(0,at/_),n.setRenderTarget(Ht),N.render(n)},Z=new ve(0,0,0),et=new ve,L=Ht=>{I.position.set(Ht.x,t-.01,Ht.z),I.lookAt(Ht.x,t+1,Ht.z),I.updateMatrixWorld(),I.updateProjectionMatrix(),n.getClearColor(et);let St=n.getClearAlpha(),at=s.overrideMaterial,Mt=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,n.setClearColor(Z,1),s.overrideMaterial=F;for(let[Ft,mt,Rt,Tt,Vt]of[[g,1,1,3.2,4],[T,0,1.5,1.2,2]])C.uBase.value=mt,C.uFar.value=Rt,n.setRenderTarget(Ft[0]),n.clear(),n.render(s,I),$(Ft,Tt,Vt);s.overrideMaterial=at,n.shadowMap.autoUpdate=Mt,n.setRenderTarget(null),n.setClearColor(et,St),p.uVP.value.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)},ct=(()=>{let Ht=new ei;Ht.background=new ve("#050506");let St=(Ft,mt,Rt,Tt)=>{let Vt=new Ce(new Ln(Ft,mt),new an({color:new ve(1,.98,.95).multiplyScalar(Tt),side:ze}));Vt.position.copy(new Zs(...Rt).normalize().multiplyScalar(15)),Vt.lookAt(0,0,0),Ht.add(Vt)};St(10,6,[-.2,1,.2],6),St(1.6,12,[-.85,.3,.45],7),St(3.2,2.2,[.42,.62,.66],9),St(1.2,10,[.75,.2,-.6],3);let at=new Li(n),Mt=at.fromScene(Ht,.01).texture;return at.dispose(),Mt})(),q=null,ot=Ht=>{q=Ht,s.add(Ht.root),Ht.root.traverse(St=>{St.isMesh&&!Ht.clear.includes(St)&&St.layers.enable(Uf)}),l.push(...Ht.clear);for(let St of[Ht.M.lens,Ht.M.lensGlass])St&&(St.envMap=ct,St.needsUpdate=!0)},At=Nf(e);s.add(At.group),l.push(At.group);let wt={w:1920,h:1080,pr:1},re=(Ht,St,at)=>{Object.assign(wt,{w:Ht,h:St,pr:at}),n.setPixelRatio(at),n.setSize(Ht,St,!1),o.setPixelRatio(at),o.setSize(Ht,St),r.aspect=Ht/St,r.updateProjectionMatrix(),p.uRes.value.set(Math.round(Ht*at),Math.round(St*at)),At.resize(Math.round(Ht*at),Math.round(St*at),at)},dt=(Ht,St={})=>{let{tx:at,ty:Mt,tz:Ft,az:mt,el:Rt,d:Tt}=Ht,Vt=Ht.fov??30;r.fov!==Vt&&(r.fov=Vt,r.updateProjectionMatrix()),r.position.set(at+Tt*Math.cos(Rt)*Math.sin(mt),Mt+Tt*Math.sin(Rt),Ft+Tt*Math.cos(Rt)*Math.cos(mt)),r.lookAt(at,Mt,Ft),r.setViewOffset(wt.w,wt.h,-(Ht.sx??0),-(Ht.sy??0),wt.w,wt.h),r.updateMatrixWorld();let Dt=q?q.root.position:new Zs;f.target.position.set(Dt.x+.1,Dt.y,Dt.z),f.position.copy(f.target.position).addScaledVector(d,9),f.target.updateMatrixWorld(),At.update(r,St),L(Dt),o.render()},Gt=new Zs;return{renderer:n,scene:s,camera:r,composer:o,gtao:a,key:f,resize:re,frame:dt,addBee:ot,size:wt,floorY:t,project:Ht=>(Gt.copy(Ht).project(r),Gt.z>1?null:[(Gt.x*.5+.5)*wt.w,(-Gt.y*.5+.5)*wt.h]),setAOSkip:Ht=>{h=Ht},setQuality:({samples:Ht,ao:St,shadow:at})=>{if(Ht!==void 0)for(let Mt of[o.renderTarget1,o.renderTarget2])Mt.samples=Ht,Mt.dispose();St!==void 0&&(a.enabled=St),at!==void 0&&at!==f.shadow.mapSize.x&&(f.shadow.mapSize.set(at,at),f.shadow.map?.dispose(),f.shadow.map=null)}}}var Rn=tt,zf="#8a8178";function kf({centre:i=[.05,.1,0],seed:t=5}={}){let e=li(t),n=new Ae,s=[],r=new Rn(...i),o=v=>{let M=Math.abs(v.y)<.9?new Rn(0,1,0):new Rn(1,0,0),_=new Rn().crossVectors(M,v).normalize();return[_,new Rn().crossVectors(v,_)]},a=(v,M,_,E)=>{let[S,g]=o(_.clone().normalize());return v.clone().addScaledVector(S,Math.cos(E)*M).addScaledVector(g,Math.sin(E)*M)},c=(v,M,_,E,S,{dashed:g=!1,width:T=1,opacity:I=.5,dash:C=.045}={})=>{let F=Math.max(24,Math.round(Math.abs(S-E)*M*60)),P=[];for(let et=0;et<=F;et++){let L=a(v,M,_,E+(S-E)*et/F);P.push(L.x,L.y,L.z)}let N=new Ui;N.setPositions(P);let $=new ci({color:zf,linewidth:T,transparent:!0,opacity:I,dashed:g,dashSize:C,gapSize:C*.8,depthWrite:!1,worldUnits:!1}),Z=new os(N,$);return Z.computeLineDistances(),Z.renderOrder=4,n.add(Z),s.push({m:$,width:T,opacity:I}),Z},l=(v,M,_={})=>{let E=new Ui;E.setPositions([v.x,v.y,v.z,M.x,M.y,M.z]);let S=new ci({color:zf,linewidth:_.width??1,transparent:!0,opacity:_.opacity??.45,dashed:!!_.dashed,dashSize:.04,gapSize:.035,depthWrite:!1}),g=new os(E,S);g.computeLineDistances(),g.renderOrder=4,n.add(g),s.push({m:S,width:_.width??1,opacity:_.opacity??.45})},h=[[2.75,new Rn(.35,.25,1),[[.15,1.9],[2.4,3.5],[4.1,5.6]],!1,1,.42],[2.05,new Rn(.1,1,.3),[[0,Math.PI*2]],!0,1,.45],[1.35,new Rn(1,.15,.05),[[.3,2.6],[3.3,5.5]],!1,1.1,.5],[3.45,new Rn(.55,.75,.35),[[.6,2.2],[3.6,4.6]],!1,.9,.32],[1.7,new Rn(-.4,.3,1),[[0,Math.PI*2]],!0,.9,.36],[2.35,new Rn(.9,-.2,.4),[[1,2.9],[4.2,5.9]],!1,.9,.34]],u=[];for(let[v,M,_,E,S,g]of h){for(let[T,I]of _)c(r,v,M,T,I,{dashed:E,width:S,opacity:g});u.push([v,M,_])}c(new Rn(1.2,.14,.1),.62,new Rn(.55,.05,.85),0,Math.PI*2,{dashed:!0,width:.9,opacity:.4,dash:.03}),c(new Rn(-1.15,-.25,0),.75,new Rn(-.9,-.3,.3),.4,4.6,{width:.9,opacity:.38});let d=[],f=new Ae;n.add(f);let m=new Ke(1,10,8),y=new an({color:"#5d5751",transparent:!0,opacity:.75,depthWrite:!1}),x=new Os(.62,1,28),p=new an({color:"#6e675f",transparent:!0,opacity:.7,depthWrite:!1,side:ze});for(let[v,M,_]of u)for(let[E,S]of _){let g=Math.max(1,Math.round((S-E)*1.6));for(let T=0;T<g;T++){let I=E+(S-E)*e(),C=a(r,v,M,I);if(e()<.6){let F=new Ce(m,y);F.position.copy(C),F.scale.setScalar(.009+e()*.012),F.renderOrder=5,n.add(F),d.push(F)}else{let F=new Ce(x,p);F.position.copy(C),F.scale.setScalar(.022+e()*.016),F.renderOrder=5,f.add(F)}if(e()<.35){let F=a(r,v*1.04,M,I),P=a(r,v*.96,M,I);l(F,P,{width:1,opacity:.5})}}}for(let[v,M]of[[new Rn(.9,.55,.2),new Rn(1.9,1.6,.4)],[new Rn(-.6,-.4,.3),new Rn(-1.9,-1.1,.9)],[new Rn(.2,.5,-.3),new Rn(.6,1.9,-.8)]])l(v,M,{dashed:!0,width:.9,opacity:.38});return{group:n,resize(v,M,_){for(let E of s)E.m.resolution.set(v,M),E.m.linewidth=E.width*_},update(v,M={}){let _=M.guides??1;n.userData.show=_>.001,n.visible=n.userData.show;for(let E of s)E.m.opacity=Math.min(1,E.opacity*1.1*_);y.opacity=.75*_,p.opacity=.7*_;for(let E of f.children)E.quaternion.copy(v.quaternion)}}}var Js=tt,Uo={top:"#fefcf8",mid:"#fcf9f3",low:"#f5efe7",shadow:"#c9bcae"},ws=.8;Ue.tonemapping_pars_fragment=Ue.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float p = max( color.r, max( color.g, color.b ) );
    if ( p <= ${ws.toFixed(2)} ) return color;
    float np = ${ws.toFixed(2)} + ${(1-ws).toFixed(2)} * ( 1.0 - exp( -( p - ${ws.toFixed(2)} ) / ${(1-ws).toFixed(2)} ) );
    return color * ( np / p );
  }`);var Hf=1,Gf=`varying vec3 vW;
  void main(){
  #ifdef SCREEN
    vW = vec3(0.0); gl_Position = vec4(position.xy, 0.99999, 1.0);
  #else
    vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
  #endif
  }`,Vf=`uniform vec3 uTop, uMid, uLow, uTint; uniform vec2 uRes;
  uniform sampler2D tSoft, tNear; uniform mat4 uVP; uniform float uSoft, uNear;
  varying vec3 vW;
  vec3 paper(float y){ return y > 0.42 ? mix(uMid, uTop, smoothstep(0.42, 1.0, y)) : mix(uLow, uMid, smoothstep(0.0, 0.42, y)); }
  // the inverse of the tone curve's shoulder: what to write so the output lands on c
  vec3 untone(vec3 c){
    float p = max(c.r, max(c.g, c.b));
    if (p <= ${ws.toFixed(2)}) return c;
    float pin = ${ws.toFixed(2)} - ${(1-ws).toFixed(2)} * log(max(1e-4, 1.0 - (p - ${ws.toFixed(2)}) / ${(1-ws).toFixed(2)}));
    return c * (pin / p);
  }
  float tap(sampler2D t, vec3 w){
    vec4 c = uVP * vec4(w, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
    vec2 e = smoothstep(0.0, 0.08, uv) * smoothstep(0.0, 0.08, 1.0 - uv);
    return texture2D(t, uv).r * e.x * e.y;
  }
  void main(){
    vec3 c = paper(gl_FragCoord.y / uRes.y);
  #ifndef SCREEN
    float s = clamp(tap(tSoft, vW) * uSoft + tap(tNear, vW) * uNear, 0.0, 1.0);
    c = mix(c, c * uTint, s);
  #endif
    gl_FragColor = vec4(untone(c), 1.0);
  }`,Yv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$v=`uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
  void main(){
    float w[5]; w[0] = 0.2270270270; w[1] = 0.1945945946; w[2] = 0.1216216216; w[3] = 0.0540540541; w[4] = 0.0162162162;
    vec4 c = texture2D(tSrc, vUv) * w[0];
    for (int i = 1; i < 5; i++) { c += texture2D(tSrc, vUv + uDir * float(i)) * w[i]; c += texture2D(tSrc, vUv - uDir * float(i)) * w[i]; }
    gl_FragColor = c;
  }`,Zv="varying float vH; uniform float uFloor; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vH = w.y - uFloor; gl_Position = projectionMatrix * viewMatrix * w; }",Jv="varying float vH; uniform float uFar, uBase; void main(){ float k = 1.0 - clamp(vH / uFar, 0.0, 1.0); gl_FragColor = vec4(uBase + (1.0 - uBase) * k * k, 0.0, 0.0, 1.0); }";function Wf({canvas:i,floorY:t=-1.55,span:e=3.4}){let n=new mr({canvas:i,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.toneMapping=ts,n.toneMappingExposure=1,n.outputColorSpace=Un,n.shadowMap.enabled=!0,n.shadowMap.type=Vi;let s=new ei,r=new In(30,16/9,.05,80),o=new vr(n,new pn(4,4,{type:wn,samples:8}));o.addPass(new Mr(s,r));let a=new Yi(s,r,4,4);a.output=Yi.OUTPUT.Default,a.blendIntensity=1,a.updateGtaoMaterial({radius:.13,distanceExponent:1.6,thickness:.9,scale:1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),a.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});class c extends zn{constructor(Mt){super(),this.needsSwap=!1,this.fn=Mt}render(){this.fn()}}let l=[],h=[],u=at=>{for(let Mt of l)Mt.visible=at&&Mt.userData.show!==!1;for(let Mt of h)Mt.visible=at};o.addPass(new c(()=>u(!1))),o.addPass(a),o.addPass(new c(()=>u(!0))),o.addPass(new yr);{let at=new ei;at.background=new ve("#d8d4ce");let Mt=(Rt,Tt,Vt,Dt,ae=[1,.985,.96])=>{let pe=new Ce(new Ln(Rt,Tt),new an({color:new ve(...ae).multiplyScalar(Dt),side:ze}));pe.position.copy(Vt),pe.lookAt(0,0,0),at.add(pe)};Mt(16,10,new Js(-4,16,6),3.2),Mt(3,16,new Js(-15,4,8),2.6),Mt(3,16,new Js(14,5,-6),2,[.96,.98,1]),Mt(20,3,new Js(2,2,16),1.5),Mt(8,8,new Js(10,2,12),1.1);let Ft=new Ce(new Fs(40,32),new an({color:"#e9e3da",side:ze}));Ft.rotation.x=-Math.PI/2,Ft.position.y=-3,at.add(Ft);let mt=new Li(n);s.environment=mt.fromScene(at,.025).texture,s.environmentIntensity=.62,mt.dispose()}let d=new Js(-.3,.86,.55).normalize(),f=new si("#fffaf3",3);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:18}),f.shadow.mapSize.set(4096,4096),f.shadow.radius=6,f.shadow.blurSamples=20,f.shadow.bias=-5e-4,f.shadow.normalBias=.01,s.add(f,f.target);let m=new si("#f2f6ff",1.1);m.position.set(3,3,-5),s.add(m);let y=new si("#fff6ec",.3);y.position.set(4,-1,5),s.add(y),s.add(new Bs("#ffffff","#d9cfc2",.32));let x=at=>new ve(at),p={uTop:{value:x(Uo.top)},uMid:{value:x(Uo.mid)},uLow:{value:x(Uo.low)},uTint:{value:x(Uo.shadow)},uRes:{value:new jt(1,1)},tSoft:{value:null},tNear:{value:null},uVP:{value:new fe},uSoft:{value:.42},uNear:{value:.55}},v=new Ce(new Ln(2,2),new nn({vertexShader:Gf,fragmentShader:Vf,uniforms:p,defines:{SCREEN:""},depthWrite:!1,depthTest:!1}));v.frustumCulled=!1,v.renderOrder=-10,s.add(v);let M=new Ce(new Ln(200,200).rotateX(-Math.PI/2),new nn({vertexShader:Gf,fragmentShader:Vf,uniforms:p,depthWrite:!1}));M.position.y=t,M.renderOrder=-9,s.add(M),l.push(v,M);let _=512,E=e+.8,S=()=>new pn(_,_,{type:wn}),g=[S(),S()],T=[S(),S()];p.tSoft.value=g[0].texture,p.tNear.value=T[0].texture;let I=new Ii(-E,E,E,-E,0,6);I.up.set(0,0,-1),I.layers.set(Hf);let C={uFloor:{value:t},uFar:{value:1.6},uBase:{value:1}},F=new nn({vertexShader:Zv,fragmentShader:Jv,uniforms:C,side:ze}),P=new nn({vertexShader:Yv,fragmentShader:$v,uniforms:{tSrc:{value:null},uDir:{value:new jt}},depthTest:!1,depthWrite:!1}),N=new qi(P),$=([at,Mt],Ft,mt)=>{for(let Rt=0;Rt<mt;Rt++)P.uniforms.tSrc.value=at.texture,P.uniforms.uDir.value.set(Ft/_,0),n.setRenderTarget(Mt),N.render(n),P.uniforms.tSrc.value=Mt.texture,P.uniforms.uDir.value.set(0,Ft/_),n.setRenderTarget(at),N.render(n)},Z=new ve(0,0,0),et=new ve,L="full",ct=0,q=at=>{if(L==="half"&&ct++%2||L==="quarter"&&ct++%4)return;I.position.set(at.x,t-.01,at.z),I.lookAt(at.x,t+1,at.z),I.updateMatrixWorld(),I.updateProjectionMatrix(),n.getClearColor(et);let Mt=n.getClearAlpha(),Ft=s.overrideMaterial,mt=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,n.setClearColor(Z,1),s.overrideMaterial=F;let Rt=L==="full"?[[g,1,1,3.2,4],[T,0,1.5,1.2,2]]:[[g,1,1,3.2,3]];p.uNear.value=L==="full"?.55:0;for(let[Tt,Vt,Dt,ae,pe]of Rt)C.uBase.value=Vt,C.uFar.value=Dt,n.setRenderTarget(Tt[0]),n.clear(),n.render(s,I),$(Tt,ae,pe);s.overrideMaterial=Ft,n.shadowMap.autoUpdate=mt,n.setRenderTarget(null),n.setClearColor(et,Mt),p.uVP.value.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)},ot=(()=>{let at=new ei;at.background=new ve("#050506");let Mt=(Rt,Tt,Vt,Dt)=>{let ae=new Ce(new Ln(Rt,Tt),new an({color:new ve(1,.98,.95).multiplyScalar(Dt),side:ze}));ae.position.copy(new Js(...Vt).normalize().multiplyScalar(15)),ae.lookAt(0,0,0),at.add(ae)};Mt(10,6,[-.2,1,.2],6),Mt(1.6,12,[-.85,.3,.45],7),Mt(3.2,2.2,[.42,.62,.66],9),Mt(1.2,10,[.75,.2,-.6],3);let Ft=new Li(n),mt=Ft.fromScene(at,.01).texture;return Ft.dispose(),mt})(),At=null,wt=at=>{At=at,s.add(at.root),at.root.traverse(Mt=>{Mt.isMesh&&!at.clear.includes(Mt)&&Mt.layers.enable(Hf)}),l.push(...at.clear);for(let Mt of[at.M.lens,at.M.lensGlass])Mt&&(Mt.envMap=ot,Mt.needsUpdate=!0)},re=kf();s.add(re.group),l.push(re.group);let dt={w:1920,h:1080,pr:1},Gt=(at,Mt,Ft)=>{Object.assign(dt,{w:at,h:Mt,pr:Ft}),n.setPixelRatio(Ft),n.setSize(at,Mt,!1),o.setPixelRatio(Ft),o.setSize(at,Mt),r.aspect=at/Mt,r.updateProjectionMatrix(),p.uRes.value.set(Math.round(at*Ft),Math.round(Mt*Ft)),re.resize(Math.round(at*Ft),Math.round(Mt*Ft),Ft)},Zt=(at,Mt={})=>{let{tx:Ft,ty:mt,tz:Rt,az:Tt,el:Vt,d:Dt}=at;r.position.set(Ft+Dt*Math.cos(Vt)*Math.sin(Tt),mt+Dt*Math.sin(Vt),Rt+Dt*Math.cos(Vt)*Math.cos(Tt)),r.lookAt(Ft,mt,Rt),r.setViewOffset(dt.w,dt.h,-(at.sx??0),-(at.sy??0),dt.w,dt.h),r.updateMatrixWorld();let ae=At?At.root.position:new Js;f.target.position.set(ae.x+.1,ae.y,ae.z),f.position.copy(f.target.position).addScaledVector(d,8),f.target.updateMatrixWorld(),re.update(r,Mt),q(ae),o.render()},oe=new Js;return{renderer:n,scene:s,camera:r,composer:o,gtao:a,key:f,resize:Gt,frame:Zt,addBee:wt,addBody:wt,size:dt,floorY:t,project:at=>(oe.copy(at).project(r),oe.z>1?null:[(oe.x*.5+.5)*dt.w,(-oe.y*.5+.5)*dt.h]),setAOSkip:at=>{h=at},setQuality:({samples:at,ao:Mt,shadow:Ft,floor:mt,self:Rt,blur:Tt})=>{if(Tt!==void 0&&(f.shadow.blurSamples=Tt),mt!==void 0&&(L=mt),Rt!==void 0&&(f.castShadow=Rt),at!==void 0)for(let Vt of[o.renderTarget1,o.renderTarget2])Vt.samples=at,Vt.dispose();Mt!==void 0&&(a.enabled=Mt),Ft!==void 0&&Ft!==f.shadow.mapSize.x&&(f.shadow.mapSize.set(Ft,Ft),f.shadow.map?.dispose(),f.shadow.map=null)}}}var Cn=tt,Xf="#8a8178";function qf({centre:i=[.05,.1,0],seed:t=5}={}){let e=li(t),n=new Ae,s=[],r=new Cn(...i),o=v=>{let M=Math.abs(v.y)<.9?new Cn(0,1,0):new Cn(1,0,0),_=new Cn().crossVectors(M,v).normalize();return[_,new Cn().crossVectors(v,_)]},a=(v,M,_,E)=>{let[S,g]=o(_.clone().normalize());return v.clone().addScaledVector(S,Math.cos(E)*M).addScaledVector(g,Math.sin(E)*M)},c=(v,M,_,E,S,{dashed:g=!1,width:T=1,opacity:I=.5,dash:C=.045}={})=>{let F=Math.max(24,Math.round(Math.abs(S-E)*M*60)),P=[];for(let et=0;et<=F;et++){let L=a(v,M,_,E+(S-E)*et/F);P.push(L.x,L.y,L.z)}let N=new Ui;N.setPositions(P);let $=new ci({color:Xf,linewidth:T,transparent:!0,opacity:I,dashed:g,dashSize:C,gapSize:C*.8,depthWrite:!1,worldUnits:!1}),Z=new os(N,$);return Z.computeLineDistances(),Z.renderOrder=4,n.add(Z),s.push({m:$,width:T,opacity:I}),Z},l=(v,M,_={})=>{let E=new Ui;E.setPositions([v.x,v.y,v.z,M.x,M.y,M.z]);let S=new ci({color:Xf,linewidth:_.width??1,transparent:!0,opacity:_.opacity??.45,dashed:!!_.dashed,dashSize:.04,gapSize:.035,depthWrite:!1}),g=new os(E,S);g.computeLineDistances(),g.renderOrder=4,n.add(g),s.push({m:S,width:_.width??1,opacity:_.opacity??.45})},h=[[2.75,new Cn(.35,.25,1),[[.15,1.9],[2.4,3.5],[4.1,5.6]],!1,1,.42],[2.05,new Cn(.1,1,.3),[[0,Math.PI*2]],!0,1,.45],[1.35,new Cn(1,.15,.05),[[.3,2.6],[3.3,5.5]],!1,1.1,.5],[3.45,new Cn(.55,.75,.35),[[.6,2.2],[3.6,4.6]],!1,.9,.32],[1.7,new Cn(-.4,.3,1),[[0,Math.PI*2]],!0,.9,.36],[2.35,new Cn(.9,-.2,.4),[[1,2.9],[4.2,5.9]],!1,.9,.34]],u=[];for(let[v,M,_,E,S,g]of h){for(let[T,I]of _)c(r,v,M,T,I,{dashed:E,width:S,opacity:g});u.push([v,M,_])}c(new Cn(1.2,.14,.1),.62,new Cn(.55,.05,.85),0,Math.PI*2,{dashed:!0,width:.9,opacity:.4,dash:.03}),c(new Cn(-1.15,-.25,0),.75,new Cn(-.9,-.3,.3),.4,4.6,{width:.9,opacity:.38});let d=[],f=new Ae;n.add(f);let m=new Ke(1,10,8),y=new an({color:"#5d5751",transparent:!0,opacity:.75,depthWrite:!1}),x=new Os(.62,1,28),p=new an({color:"#6e675f",transparent:!0,opacity:.7,depthWrite:!1,side:ze});for(let[v,M,_]of u)for(let[E,S]of _){let g=Math.max(1,Math.round((S-E)*1.6));for(let T=0;T<g;T++){let I=E+(S-E)*e(),C=a(r,v,M,I);if(e()<.6){let F=new Ce(m,y);F.position.copy(C),F.scale.setScalar(.009+e()*.012),F.renderOrder=5,n.add(F),d.push(F)}else{let F=new Ce(x,p);F.position.copy(C),F.scale.setScalar(.022+e()*.016),F.renderOrder=5,f.add(F)}if(e()<.35){let F=a(r,v*1.04,M,I),P=a(r,v*.96,M,I);l(F,P,{width:1,opacity:.5})}}}for(let[v,M]of[[new Cn(.9,.55,.2),new Cn(1.9,1.6,.4)],[new Cn(-.6,-.4,.3),new Cn(-1.9,-1.1,.9)],[new Cn(.2,.5,-.3),new Cn(.6,1.9,-.8)]])l(v,M,{dashed:!0,width:.9,opacity:.38});return{group:n,resize(v,M,_){for(let E of s)E.m.resolution.set(v,M),E.m.linewidth=E.width*_},update(v,M={}){let _=M.guides??1;n.userData.show=_>.001,n.visible=n.userData.show;for(let E of s)E.m.opacity=Math.min(1,E.opacity*1.1*_);y.opacity=.75*_,p.opacity=.7*_;for(let E of f.children)E.quaternion.copy(v.quaternion)}}}var Ks=tt,Fo={top:"#fefcf8",mid:"#fcf9f3",low:"#f5efe7",shadow:"#c9bcae"},Es=.8;Ue.tonemapping_pars_fragment=Ue.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float p = max( color.r, max( color.g, color.b ) );
    if ( p <= ${Es.toFixed(2)} ) return color;
    float np = ${Es.toFixed(2)} + ${(1-Es).toFixed(2)} * ( 1.0 - exp( -( p - ${Es.toFixed(2)} ) / ${(1-Es).toFixed(2)} ) );
    return color * ( np / p );
  }`);var Yf=1,$f=`varying vec3 vW;
  void main(){
  #ifdef SCREEN
    vW = vec3(0.0); gl_Position = vec4(position.xy, 0.99999, 1.0);
  #else
    vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
  #endif
  }`,Zf=`uniform vec3 uTop, uMid, uLow, uTint; uniform vec2 uRes;
  uniform sampler2D tSoft, tNear; uniform mat4 uVP; uniform float uSoft, uNear;
  varying vec3 vW;
  vec3 paper(float y){ return y > 0.42 ? mix(uMid, uTop, smoothstep(0.42, 1.0, y)) : mix(uLow, uMid, smoothstep(0.0, 0.42, y)); }
  // the inverse of the tone curve's shoulder: what to write so the output lands on c
  vec3 untone(vec3 c){
    float p = max(c.r, max(c.g, c.b));
    if (p <= ${Es.toFixed(2)}) return c;
    float pin = ${Es.toFixed(2)} - ${(1-Es).toFixed(2)} * log(max(1e-4, 1.0 - (p - ${Es.toFixed(2)}) / ${(1-Es).toFixed(2)}));
    return c * (pin / p);
  }
  float tap(sampler2D t, vec3 w){
    vec4 c = uVP * vec4(w, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
    vec2 e = smoothstep(0.0, 0.08, uv) * smoothstep(0.0, 0.08, 1.0 - uv);
    return texture2D(t, uv).r * e.x * e.y;
  }
  void main(){
    vec3 c = paper(gl_FragCoord.y / uRes.y);
  #ifndef SCREEN
    float s = clamp(tap(tSoft, vW) * uSoft + tap(tNear, vW) * uNear, 0.0, 1.0);
    c = mix(c, c * uTint, s);
  #endif
    gl_FragColor = vec4(untone(c), 1.0);
  }`,Kv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jv=`uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
  void main(){
    float w[5]; w[0] = 0.2270270270; w[1] = 0.1945945946; w[2] = 0.1216216216; w[3] = 0.0540540541; w[4] = 0.0162162162;
    vec4 c = texture2D(tSrc, vUv) * w[0];
    for (int i = 1; i < 5; i++) { c += texture2D(tSrc, vUv + uDir * float(i)) * w[i]; c += texture2D(tSrc, vUv - uDir * float(i)) * w[i]; }
    gl_FragColor = c;
  }`,Qv="varying float vH; uniform float uFloor; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vH = w.y - uFloor; gl_Position = projectionMatrix * viewMatrix * w; }",ty="varying float vH; uniform float uFar, uBase; void main(){ float k = 1.0 - clamp(vH / uFar, 0.0, 1.0); gl_FragColor = vec4(uBase + (1.0 - uBase) * k * k, 0.0, 0.0, 1.0); }";function Jf({canvas:i,floorY:t=-1.55}){let e=new mr({canvas:i,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.toneMapping=ts,e.toneMappingExposure=1,e.outputColorSpace=Un,e.shadowMap.enabled=!0,e.shadowMap.type=Vi;let n=new ei,s=new In(30,16/9,.05,80),r=new vr(e,new pn(4,4,{type:wn,samples:8}));r.addPass(new Mr(n,s));let o=new Yi(n,s,4,4);o.output=Yi.OUTPUT.Default,o.blendIntensity=1,o.updateGtaoMaterial({radius:.13,distanceExponent:1.6,thickness:.9,scale:1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),o.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});class a extends zn{constructor(at){super(),this.needsSwap=!1,this.fn=at}render(){this.fn()}}let c=[],l=[],h=St=>{for(let at of c)at.visible=St&&at.userData.show!==!1;for(let at of l)at.visible=St};r.addPass(new a(()=>h(!1))),r.addPass(o),r.addPass(new a(()=>h(!0))),r.addPass(new yr);{let St=new ei;St.background=new ve("#d8d4ce");let at=(mt,Rt,Tt,Vt,Dt=[1,.985,.96])=>{let ae=new Ce(new Ln(mt,Rt),new an({color:new ve(...Dt).multiplyScalar(Vt),side:ze}));ae.position.copy(Tt),ae.lookAt(0,0,0),St.add(ae)};at(16,10,new Ks(-4,16,6),3.2),at(3,16,new Ks(-15,4,8),2.6),at(3,16,new Ks(14,5,-6),2,[.96,.98,1]),at(20,3,new Ks(2,2,16),1.5),at(8,8,new Ks(10,2,12),1.1);let Mt=new Ce(new Fs(40,32),new an({color:"#e9e3da",side:ze}));Mt.rotation.x=-Math.PI/2,Mt.position.y=-3,St.add(Mt);let Ft=new Li(e);n.environment=Ft.fromScene(St,.025).texture,n.environmentIntensity=.62,Ft.dispose()}let u=new Ks(-.3,.86,.55).normalize(),d=new si("#fffaf3",3);d.castShadow=!0,Object.assign(d.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:1,far:16}),d.shadow.mapSize.set(4096,4096),d.shadow.radius=6,d.shadow.blurSamples=20,d.shadow.bias=-5e-4,d.shadow.normalBias=.01,n.add(d,d.target);let f=new si("#f2f6ff",1.1);f.position.set(3,3,-5),n.add(f);let m=new si("#fff6ec",.3);m.position.set(4,-1,5),n.add(m),n.add(new Bs("#ffffff","#d9cfc2",.32));let y=St=>new ve(St),x={uTop:{value:y(Fo.top)},uMid:{value:y(Fo.mid)},uLow:{value:y(Fo.low)},uTint:{value:y(Fo.shadow)},uRes:{value:new jt(1,1)},tSoft:{value:null},tNear:{value:null},uVP:{value:new fe},uSoft:{value:.42},uNear:{value:.55}},p=new Ce(new Ln(2,2),new nn({vertexShader:$f,fragmentShader:Zf,uniforms:x,defines:{SCREEN:""},depthWrite:!1,depthTest:!1}));p.frustumCulled=!1,p.renderOrder=-10,n.add(p);let v=new Ce(new Ln(200,200).rotateX(-Math.PI/2),new nn({vertexShader:$f,fragmentShader:Zf,uniforms:x,depthWrite:!1}));v.position.y=t,v.renderOrder=-9,n.add(v),c.push(p,v);let M=512,_=4.2,E=()=>new pn(M,M,{type:wn}),S=[E(),E()],g=[E(),E()];x.tSoft.value=S[0].texture,x.tNear.value=g[0].texture;let T=new Ii(-_,_,_,-_,0,6);T.up.set(0,0,-1),T.layers.set(Yf);let I={uFloor:{value:t},uFar:{value:1.6},uBase:{value:1}},C=new nn({vertexShader:Qv,fragmentShader:ty,uniforms:I,side:ze}),F=new nn({vertexShader:Kv,fragmentShader:jv,uniforms:{tSrc:{value:null},uDir:{value:new jt}},depthTest:!1,depthWrite:!1}),P=new qi(F),N=([St,at],Mt,Ft)=>{for(let mt=0;mt<Ft;mt++)F.uniforms.tSrc.value=St.texture,F.uniforms.uDir.value.set(Mt/M,0),e.setRenderTarget(at),P.render(e),F.uniforms.tSrc.value=at.texture,F.uniforms.uDir.value.set(0,Mt/M),e.setRenderTarget(St),P.render(e)},$=new ve(0,0,0),Z=new ve,et="full",L=0,ct=St=>{if(et==="half"&&L++%2||et==="quarter"&&L++%4)return;T.position.set(St.x,t-.01,St.z),T.lookAt(St.x,t+1,St.z),T.updateMatrixWorld(),T.updateProjectionMatrix(),e.getClearColor(Z);let at=e.getClearAlpha(),Mt=n.overrideMaterial,Ft=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setClearColor($,1),n.overrideMaterial=C;let mt=et==="full"?[[S,1,1,3.2,4],[g,0,1.5,1.2,2]]:[[S,1,1,3.2,3]];x.uNear.value=et==="full"?.55:0;for(let[Rt,Tt,Vt,Dt,ae]of mt)I.uBase.value=Tt,I.uFar.value=Vt,e.setRenderTarget(Rt[0]),e.clear(),e.render(n,T),N(Rt,Dt,ae);n.overrideMaterial=Mt,e.shadowMap.autoUpdate=Ft,e.setRenderTarget(null),e.setClearColor(Z,at),x.uVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)},q=(()=>{let St=new ei;St.background=new ve("#050506");let at=(mt,Rt,Tt,Vt)=>{let Dt=new Ce(new Ln(mt,Rt),new an({color:new ve(1,.98,.95).multiplyScalar(Vt),side:ze}));Dt.position.copy(new Ks(...Tt).normalize().multiplyScalar(15)),Dt.lookAt(0,0,0),St.add(Dt)};at(10,6,[-.2,1,.2],6),at(1.6,12,[-.85,.3,.45],7),at(3.2,2.2,[.42,.62,.66],9),at(1.2,10,[.75,.2,-.6],3);let Mt=new Li(e),Ft=Mt.fromScene(St,.01).texture;return Mt.dispose(),Ft})(),ot=null,At=St=>{ot=St,n.add(St.root),St.root.traverse(at=>{at.isMesh&&!St.clear.includes(at)&&at.layers.enable(Yf)}),c.push(...St.clear);for(let at of[St.M.lens,St.M.lensGlass])at&&(at.envMap=q,at.needsUpdate=!0)},wt=qf();n.add(wt.group),c.push(wt.group);let re={w:1920,h:1080,pr:1},dt=(St,at,Mt)=>{Object.assign(re,{w:St,h:at,pr:Mt}),e.setPixelRatio(Mt),e.setSize(St,at,!1),r.setPixelRatio(Mt),r.setSize(St,at),s.aspect=St/at,s.updateProjectionMatrix(),x.uRes.value.set(Math.round(St*Mt),Math.round(at*Mt)),wt.resize(Math.round(St*Mt),Math.round(at*Mt),Mt)},Gt=(St,at={})=>{let{tx:Mt,ty:Ft,tz:mt,az:Rt,el:Tt,d:Vt}=St;s.position.set(Mt+Vt*Math.cos(Tt)*Math.sin(Rt),Ft+Vt*Math.sin(Tt),mt+Vt*Math.cos(Tt)*Math.cos(Rt)),s.lookAt(Mt,Ft,mt),s.setViewOffset(re.w,re.h,-(St.sx??0),-(St.sy??0),re.w,re.h),s.updateMatrixWorld();let Dt=ot?ot.root.position:new Ks;d.target.position.set(Dt.x+.1,Dt.y,Dt.z),d.position.copy(d.target.position).addScaledVector(u,8),d.target.updateMatrixWorld(),wt.update(s,at),ct(Dt),r.render()},Zt=new Ks;return{renderer:e,scene:n,camera:s,composer:r,gtao:o,key:d,resize:dt,frame:Gt,addBee:At,size:re,floorY:t,project:St=>(Zt.copy(St).project(s),Zt.z>1?null:[(Zt.x*.5+.5)*re.w,(-Zt.y*.5+.5)*re.h]),setAOSkip:St=>{l=St},setQuality:({samples:St,ao:at,shadow:Mt,floor:Ft,self:mt,blur:Rt})=>{if(Rt!==void 0&&(d.shadow.blurSamples=Rt),Ft!==void 0&&(et=Ft),mt!==void 0&&(d.castShadow=mt),St!==void 0)for(let Tt of[r.renderTarget1,r.renderTarget2])Tt.samples=St,Tt.dispose();at!==void 0&&(o.enabled=at),Mt!==void 0&&Mt!==d.shadow.mapSize.x&&(d.shadow.mapSize.set(Mt,Mt),d.shadow.map?.dispose(),d.shadow.map=null)}}}var ey=i=>{let t=Math.min(1,Math.max(0,i));return t*t*t*(t*(t*6-15)+10)},sn=(i,t,e)=>ey((i-t)/(e-t)),Sr=(i,t,e)=>Math.min(e,Math.max(t,i)),ny=(i,t,e)=>i+(t-i)*e,r0=-.72,iy=.074,Mi=.86,Si=.86,Ts=i=>{let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t};function Oo(i,t,e,n,s=30){let r=[],o=[];for(let a=0;a<=s;a++){let c=a/s,l=i+(t-i)*c,h=e(c);r.push([l,h]),o.push([l,Math.max(0,h-n)])}return[...r,...o.reverse()]}function Yn(i,t,e,n,s,r,o,a=.014,c=0){let l=Math.sign(t-i)||1,h=[[i,e-n],[i,e-a],[i+l*a,e],[t-l*a,e+c],[t,e+c-a],[t,e-n]];return Ts(xs(h,{a0:s*Re,a1:r*Re,segs:o,smooth:10}))}function hi(i,t,e,n,s,r=.012,o=.032,a=.012){let c=Math.sign(e-t)||1,l=12,h=d=>Math.max(0,i(d)+r),u=[[t,Math.max(0,h(t)-o)],[t,Math.max(0,h(t)-a)]];for(let d=0;d<=l;d++){let f=t+c*a+(e-t-2*c*a)*d/l;u.push([f,h(f)])}u.push([e,Math.max(0,h(e)-a)],[e,Math.max(0,h(e)-o)]);for(let d=l-1;d>=1;d--){let f=t+(e-t)*d/l;u.push([f,Math.max(0,h(f)-o)])}return xs(u,{a0:n*Re,a1:s*Re,segs:Math.max(3,Math.round(Math.abs(s-n)/3.5)),smooth:24})}var bi=(i,t,e,n,s)=>qe(i,t,e,n,s).rotateY(-Math.PI/2),Kf=(i,t,e,n,s)=>qe(i,t,e,n,s).rotateZ(Math.PI/2),Fi=[-.42,.8],Bo=.45,ph=i=>{let t=(i-Bo)/(i<Bo?Bo:1-Bo);return .5*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(t),i<Bo?2.2:3.2)))},xn=i=>ph(Sr((i-Fi[0])/(Fi[1]-Fi[0]),0,1)),Hr=-.06,zo=-1.8,Ja=i=>.86*Math.pow(Math.sin(Math.PI*Sr(.035+i*.94,0,1)),.55)*(1+.06*Math.sin(Math.PI*i)-.05*i),_n=i=>Ja(Sr((i-Hr)/(zo-Hr),0,1)),$e=i=>Hr+(zo-Hr)*i,fh=.196,jf=[{m:[.44,-.14,.47],home:[1.74,1.26],Lc:.13,Lf:.82,Lt:.86,Lr:.36},{m:[.26,-.13,.48],home:[.76,1.86],Lc:.13,Lf:.8,Lt:.84,Lr:.35},{m:[.02,-.13,.48],home:[-.58,1.92],Lc:.13,Lf:.86,Lt:.9,Lr:.36},{m:[-.22,-.13,.42],home:[-1.6,1.38],Lc:.13,Lf:.92,Lt:.96,Lr:.38}],sy=["L1","L2","L3","L4","R1","R2","R3","R4"],ry=i=>{let t=jf[i%4],e=i<4?-1:1;return[t.home[0],r0+iy,e*t.home[1]]},oy=[[1.5,-.12,.86],[.66,-.3,1.3],[-.4,-.36,1.32],[-1.3,-.26,1]],ay=i=>{let t=oy[i%4];return[t[0],t[1],(i<4?-1:1)*t[2]]};function cy(i,t){let e=t[0]-i.m[0],n=t[2]-i.m[2],s=t[1]-i.m[1],r=Math.atan2(n,e),a=Math.hypot(e,n)-i.Lc-i.Lr*.36,c=s+i.Lr*.93,l=Math.hypot(a,c),h=Sr(l,Math.abs(i.Lf-i.Lt)+.02,(i.Lf+i.Lt)*.995),u=Sr((i.Lf*i.Lf+h*h-i.Lt*i.Lt)/(2*i.Lf*h),-1,1),d=Math.atan2(c,a)+Math.acos(u),f=i.Lf*Math.cos(d),m=i.Lf*Math.sin(d),y=a/(l||1)*h,x=c/(l||1)*h,p=Math.atan2(x-m,y-f),v=Math.atan2(-.93,.36);return{yaw:r,fem:d,tib:p-d,tar:v-p}}function ly(i){let t=(x,p=0,v=0,M=0)=>{let _=new Ae;return _.position.set(p,v,M),x.add(_),_},e=new Map,n=(x,p,v,M)=>{e.has(x)||e.set(x,new Map);let _=e.get(x);_.has(v)||_.set(v,[]),_.get(v).push(M?p.applyMatrix4(M):p)},s=()=>{for(let[x,p]of e)for(let[v,M]of p)xt(x,Ku(M),v);e.clear()},r=new fe,o=new fe,a=(x,p,v,M,_=1,E=i.black)=>n(x,new Ze(.0075*_,.0085*_,.01,8),E,r.makeTranslation(p,Math.cos(v)*M,Math.sin(v)*M).multiply(o.makeRotationX(v))),c=(x,p,v,M,_,E=i.black)=>n(x,new Ai(Math.abs(v-p),.006,.006),E,r.makeTranslation((p+v)/2,Math.cos(M)*_,Math.sin(M)*_).multiply(o.makeRotationX(M))),l=(x,p,v,M,_,E,S,g=.012)=>n(x,Sn(E,g,_,Math.min(.006,g/2.2)),S,r.makeTranslation(p,Math.cos(v)*M,Math.sin(v)*M).multiply(o.makeRotationX(v))),h=(x,p,v,M=!0,_=0,E=!1)=>{let S=new Ae;x.add(S),xt(S,bi(-v/2,v/2,0,p,p*.22),i.black),_&&xt(S,vi(_,p*1.14,p*.98,v*.5,p*.5),i.graphite),xt(S,bi(-v*.1,v*.1,p*.92,p*1.03,.004),E?i.orange:i.gunmetal);for(let g of[-1,1]){let T=g*(v/2-.004),I=T+g*.013;xt(S,bi(Math.min(T,I),Math.max(T,I),p*.6,p*.86,.004),M&&g<0?i.orange:i.graphite);let C=g*v*.5,F=C+g*.016;xt(S,bi(Math.min(C,F),Math.max(C,F),0,p*.42,.005),i.graphite);for(let P=0;P<6;P++){let N=P/6*Math.PI*2;n(S,new Ze(.006,.006,.008,6).rotateX(Math.PI/2),i.steel,r.makeTranslation(Math.cos(N)*p*.5,Math.sin(N)*p*.5,g*(v/2+.012)))}}return xt(S,sh(p*.14,p*.14,v+.05,14),i.steel),S},u=new tt(0,1,0),d=new ln,f=new tt(1,1,1),m=(x,p,v,M,_=.0042)=>{let E=new Ze(5e-4,_,M,5,1).translate(0,M/2,0);d.setFromUnitVectors(u,v.clone().normalize()),n(x,E,i.black,new fe().compose(p,d,f))};return{grp:t,decal:n,flush:s,bolt:a,seam:c,tab:l,wheelZ:h,spike:m,bristles:(x,p,v,M,_,E,S,g=[.4,.85],T=.0042)=>{for(let I=0;I<_;I++){let C=p+(v-p)*((I+S())/_),F=S()*Math.PI*2,P=g[0]+(g[1]-g[0])*S(),N=Math.cos(F),$=Math.sin(F);m(x,new tt(C,N*M,$*M),new tt(Math.sin(P),Math.cos(P)*N,Math.cos(P)*$),E*(.7+.6*S()),T)}}}}function Qf({seed:i=11}={}){let t=Sf();t.canopy=new ii({color:"#ffffff",roughness:.02,metalness:0,transmission:1,thickness:.04,ior:1.42,specularIntensity:1,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:2.2}),t.glow=new bn({color:"#000000",emissive:"#ff6a1c",emissiveIntensity:1.6}),t.glowO=new bn({color:"#ff5a1f",emissive:"#ff5010",emissiveIntensity:1.25,roughness:.32,metalness:0}),t.glowHot=new bn({color:"#000000",emissive:"#ffa21a",emissiveIntensity:3,roughness:.4,metalness:0}),t.glowTube=new bn({color:"#000000",emissive:"#ff7a14",emissiveIntensity:2.6,roughness:.35,metalness:0});let e=li(i),n=ly(t),{grp:s,bolt:r,seam:o,tab:a,wheelZ:c}=n,l=new Ae,h=[],u=(U,B,j,nt=0,lt=1,pt=null,it=null)=>{let Xt=new gn(...B).normalize();return h.push({obj:U,home:U.position.clone(),q0:U.quaternion.clone(),dir:Xt,dist:j,s:nt,f:lt,spin:pt,far:it?new gn(...it):Xt.clone().multiplyScalar(j*1.6+.25)}),U},d=[],f={},m=(U,B,j,nt,lt)=>{f[U]||(f[U]={obj:B,at:new gn(j,nt,lt)})},y=U=>[-1,1].map(B=>{let j=new Ae;return j.scale.z=B,U.add(j),j}),x=new gn(1,0,0),p=new gn(0,1,0),v=new gn(0,0,1),M=s(l),_=y(M),E=[],S=(U,B,j,nt="T")=>(E.push({obj:U,axis:B,rate:j,clock:nt,q0:U.quaternion.clone()}),U),g=(U,B)=>{let j=new Ae;U.add(j),xt(j,qe(-.03,.03,B*.55,B,B*.12),t.black),xt(j,qe(.026,.034,B*.9,B*1.01,.003),t.orange),xt(j,qe(0,.03,B*.5,B*.8,.005),t.graphite),xt(j,qe(-.01,.018,B*.34,B*.56,.004),t.gunmetal);let nt=xt(j,new Ke(B*.6,32,16,0,Math.PI*2,0,1.2),t.lens);nt.rotation.z=-Math.PI/2,nt.position.x=-B*.32,xt(j,Xe(B*.13,B*.13,.006,20),t.amber,B*.29,0,0);let lt=xt(j,new Ke(B*.82,40,20,0,Math.PI*2,0,1.25),t.lensGlass);return lt.rotation.z=-Math.PI/2,lt.position.x=-B*.42,d.push(lt),j},T=(U,B,j,nt,lt,pt)=>{let it=S(s(U,B,0,0),x,pt),Xt=s(it);Xt.scale.y=lt,xt(Xt,qe(-.035,.035,j*.7,j*.92,.01),t.graphite);for(let Jt=0;Jt<nt;Jt++){let bt=Jt/nt*Math.PI*2,ne=s(Xt,0,Math.cos(bt)*j,Math.sin(bt)*j);ne.rotation.x=-bt,Jt%3===0?xt(ne,vi(9,.042,.034,.03,.01).rotateX(Math.PI/2),t.black):Jt%3===1?xt(ne,Xe(.024,.024,.07,10),Jt%6===1?t.gunmetal:t.black):xt(ne,Sn(.05,.03,.04,.008),Jt%12===2?t.orange:t.graphite)}return it},I=s(M),C=s(I);C.scale.y=Mi,xt(C,xs(Oo(Fi[0]+.02,Fi[1]-.03,U=>ph(U)*.88,.03)),t.black),xt(C,xs(Oo(Fi[0]+.05,Fi[1]-.08,U=>ph(U)*.6,.02)),t.graphite),xt(C,Ts(xs(Oo(Fi[0]+.08,.5,U=>ph(.06+U*.66)*.95,.03,10),{a0:138*Re,a1:222*Re,segs:6})),t.graphite);let F=[[-.37,-.17],[-.12,.1],[.15,.365]],P=[[6.5,30],[39,61],[70,95]],N=(U,B,j,nt,lt,pt,it)=>{let Xt=Math.max(2,Math.round((pt-lt)/9));for(let bt of[j+.022,nt-.022])for(let ne=0;ne<=Xt;ne++)r(U,bt,(lt+3+(pt-lt-6)*ne/Xt)*Re,B(bt)+it+.001,1.15);let Jt=Math.max(1,Math.round(Math.abs(nt-j)/.08));for(let bt of[lt+2.6,pt-2.6])for(let ne=1;ne<Jt;ne++){let G=j+(nt-j)*ne/Jt;r(U,G,bt*Re,B(G)+it+.001,1.15)}},$=[],Z=[];for(let U of y(I)){let B=s(U);B.scale.y=Mi;let j=s(B),nt=s(B);for(let[lt,[pt,it]]of F.entries()){for(let[Jt,[bt,ne]]of P.entries()){let G=Jt<2?j:nt;xt(G,hi(xn,pt,it,bt,ne),t.shell),N(G,xn,pt,it,bt,ne,.012)}let Xt=(pt+it)/2;lt===1&&a(j,Xt,51.5*Re,xn(Xt)+.014,.03,.1,t.black),lt===2&&a(nt,pt+.06,90*Re,xn(pt+.06)+.014,.04,.06,t.orange)}$.push(j),Z.push(nt),u(j,[0,1,.5],.36,.05,.7,null,[0,.9,.5]),u(nt,[.05,-.05,1],.36,.05,.7,null,[.05,-.1,.9])}let et=s(I);{let U=s(et);U.scale.y=Mi,xt(U,hi(xn,-.36,.58,-6,6,-.006,.03,.006),t.black);for(let B=0;B<8;B++){let j=-.27+B*.105,nt=S(s(et,j,(xn(j)-.006)*Mi,0),p,B%2?1.4:-1.4);xt(nt,vi(11,.029,.024,.016,.008).rotateX(Math.PI/2),B%3===1?t.gunmetal:t.graphite),xt(nt,new Ze(.011,.011,.026,10),B===2||B===5?t.orange:t.black,0,.008,0)}}m("channel",et,.1,.44,0),u(et,[0,1,0],.5,.15,.8,null,[0,1,0]);let L=s(I);for(let U of y(L)){let B=s(U);B.scale.y=Mi;let[j,nt]=[.415,.555];for(let[lt,pt]of P)xt(B,hi(xn,j,nt,lt,pt,.015),t.shell),N(B,xn,j,nt,lt,pt,.015);a(B,.49,51.5*Re,xn(.49)+.018,.03,.06,t.orange)}m("visor",L,.5,.4,.2),u(L,[.5,1,0],.4,.1,.75,null,[.6,.9,0]);let ct=[.6,Fi[1]+.004],q=s(I);{let U=s(q);U.scale.y=Mi,xt(U,hi(xn,ct[0],ct[1],-128,128,.016,.034,.012),t.shell);for(let B=0;B<=24;B++)r(U,ct[0]+.022,(-122+B*244/24)*Re,xn(ct[0]+.022)+.017,1.15);for(let B of[-1,1])for(let j=0;j<4;j++){let nt=ct[0]+.045+j*.035;r(U,nt,B*124.5*Re,xn(nt)+.017,1.15)}xt(U,hi(xn,ct[0]+.01,.76,129,136,.006,.03,.006),t.graphite),xt(U,hi(xn,ct[0]+.01,.76,-136,-129,.006,.03,.006),t.graphite)}m("face",q,.72,.22,.26),u(q,[1,.1,0],.32,.15,.8,null,[1,.1,0]);let ot=U=>{let B=Fi[0]+(Fi[1]-Fi[0])*Bo,j=Fi[1];for(let nt=0;nt<40;nt++){let lt=(B+j)/2;xn(lt)>U?B=lt:j=lt}return(B+j)/2},At=(U,B,j)=>{let nt=U/Mi,lt=Math.hypot(nt,B),pt=ot(Math.max(.001,lt-j)),it=(xn(pt+.002)-xn(pt-.002))/.004;return{p:new gn(pt,U,B),n:new gn(-it,nt/(Mi*lt),B/lt).normalize()}},wt=(U,B,j,nt)=>{let lt=s(U);lt.scale.setScalar(B/fh);let pt=s(lt);Co(pt,j);let it=fh;xt(pt,qe(-.11,.074,it*.84,it*1,.012),t.black),xt(pt,qe(.05,.08,it*.9,it*1.1,.006),t.glowO),xt(pt,qe(.052,.062,it*.82,it*.9,.002),t.glow),xt(pt,qe(.03,.062,it*.72,it*.86,.008),t.graphite),xt(pt,qe(.036,.054,it*.58,it*.74,.006),t.black),xt(pt,qe(.042,.05,it*.52,it*.6,.003),t.gunmetal),xt(pt,qe(-.02,-.008,0,it*.9,.003),t.black),xt(pt,qe(.04,.046,it*.22,it*.56,.002),t.graphite);for(let G=0;G<10;G++){let W=G/10*Math.PI*2,Y=xt(pt,Sn(.006,it*.42,it*.17,.002),G%2?t.black:t.graphite,.046,Math.cos(W)*it*.4,Math.sin(W)*it*.4);Y.rotation.x=W+.6}let Xt=xt(pt,new Ke(it*.46,48,24,0,Math.PI*2,0,1),t.lens);Xt.rotation.z=-Math.PI/2,Xt.position.x=.012,xt(pt,qe(.06,.066,it*.12,it*.19,.002),t.gunmetal),xt(pt,Xe(it*.1,it*.1,.006,24),t.amber,.064,0,0);let Jt=it*1,bt=xt(pt,new Ke(Jt,72,36,0,Math.PI*2,0,1.05),t.lensGlass);bt.rotation.z=-Math.PI/2,bt.position.x=.07-Jt*Math.cos(1.05),bt.castShadow=!1,d.push(bt);let ne=s(lt);Co(ne,nt),xt(ne,qe(-.05,.05,it*1.06,it*1.34,.014),t.shell),xt(ne,qe(-.05,.04,it*1,it*1.08,.004),t.black);for(let G=0;G<8;G++)r(ne,.05,G/8*Math.PI*2+.2,it*1.22,1.6);return{mount:pt,kids:[...pt.children],glass:bt}},re=[["ame",-.05,.128,.104,.5],["pme",.155,.066,.054,.3],["ple",.14,.205,.052,.25],["ale",0,.3,.054,.25]],dt=[],Gt=[],Zt=[];for(let U of y(I))for(let[B,j,nt,lt,pt]of re){let{p:it,n:Xt}=At(j,nt,.016),Jt=Xt.clone().lerp(new gn(1,0,0),pt).normalize();if(B==="ame"){let bt=s(U,it.x,it.y,it.z),{mount:ne,kids:G,glass:W}=wt(bt,lt,Jt,Xt),Y=[0,.16,.16,.26,.34,.42,.04,.5,...Array(10).fill(.56),.66,.74,.76,1];dt.push(G.map((k,b)=>({o:k,home:k.position.clone(),q0:k.quaternion.clone(),off:Y[b]??.5,spin:b>=8&&b<18?0:b%2?1.6:-1.3,blade:b>=8&&b<18}))),Gt.push(bt),U.scale.z>0&&(m("lens",ne,.08,0,0),m("iris",G[7],0,fh*.4,0),m("eyeGlass",W,0,fh,0)),u(bt,[1,.1,.3],.3,.3,.9,null,[.9,.1,.35])}else{let bt=s(U,it.x,it.y,it.z),ne=s(bt);wt(ne,lt,Jt,Xt),Zt.push({sw:ne,p:bt,key:B,k:Zt.length}),U.scale.z>0&&B==="ale"&&m("ale",bt,.03,0,0),u(bt,[Xt.x*.5+.3,Xt.y,Xt.z],.34,.2,.9,null,[Xt.x*.5+.3,Xt.y*.9,Xt.z*.9])}}let oe=s(I);{xt(oe,Ts(Sn(.36,.16,.6,.012)),t.black,.56,-.32,0),xt(oe,Ts(Sn(.22,.05,.46,.01)),t.graphite,.62,-.41,0);let U=S(s(oe,.64,-.31,0),v,1.1);xt(U,vi(20,.1,.088,.03,.03,5),t.gunmetal),xt(U,bi(-.03,.03,0,.04,.006),t.black);for(let B of[-1,1]){let j=S(s(oe,.7,-.3,B*.24),x,B*1.6);xt(j,Zu(14,.07,.06,.024,.016),t.black),xt(j,Xe(.026,.026,.04,14),B>0?t.orange:t.gunmetal,.014,0,0);let nt=s(oe,.42,-.16,B*.3);Co(nt,new gn(.62,-.36,-B*.28)),xt(nt,Xe(.024,.024,.16,12),t.black,.08,0,0),xt(nt,Xe(.01,.01,.14,8),t.steel,.2,0,0),xt(nt,Sn(.03,.036,.036,.008),t.graphite,.28,0,0),xt(oe,Di([[.36,-.06,B*.4],[.56,-.18,B*.38],[.7,-.28,B*.3],[.76,-.38,B*.2]],.013,40,8),t.orange),xt(oe,Di([[.3,-.12,B*.36],[.5,-.3,B*.3],[.66,-.36,B*.24],[.72,-.44,B*.12]],.011,40,8),t.black),xt(oe,Di([[.4,-.2,B*.24],[.58,-.36,B*.32],[.7,-.3,B*.36],[.74,-.2,B*.4]],.01,40,8),t.graphite);for(let lt=0;lt<3;lt++)xt(oe,Sn(.04,.03,.036,.008),lt===1?t.steel:t.graphite,.46+lt*.08,-.34,B*(.26-lt*.02))}}for(let U=0;U<8;U++){let B=-.28+U*.08;n.decal(oe,Sn(.012,.07,.016,.004),U%4===1?t.graphite:t.steel,new fe().makeTranslation(.745,-.33,B)),n.decal(oe,new Ze(.008,.009,.012,8).rotateZ(-Math.PI/2),t.gunmetal,new fe().makeTranslation(.745,-.265,B+.04))}m("jaw",oe,.62,-.32,.2),u(oe,[.6,-1,0],.3,.2,.85,null,[.6,-.5,0]);let Kt=[];for(let U of y(I)){let B=s(U,.7,-.16,.13);xt(B,bi(-.06,.06,0,.05,.01),t.black),xt(B,bi(.054,.068,.03,.054,.003),t.glowO);let j=s(B),nt=s(j);Co(nt,new gn(.32,-1,-.06)),xt(nt,Xe(.07,.058,.27,16),t.black,.13,0,0),xt(nt,qe(-.004,.024,.06,.104,.004),t.glowO);let lt=it=>.104+.036*Math.sin(Math.PI*Sr((it-.02)/.24,0,1));xt(nt,hi(lt,.03,.13,-150,150,0,.034,.012),t.shell),xt(nt,hi(lt,.142,.24,-142,142,.004,.034,.012),t.shell);for(let it of[.05,.11,.162,.22])for(let Xt of[-110,-55,0,55,110])r(nt,it,Xt*Re,lt(it)+.003,1.2);xt(nt,qe(.236,.27,.03,.072,.006),t.black),xt(nt,qe(.262,.274,.036,.058,.002),t.glowO);let pt=s(j,.07,-.21,-.012);xt(pt,Fr([[.07,-.21,-.012],[.165,-.29,-.02],[.225,-.395,-.04],[.235,-.475,-.064]],.066,.031,36,16),t.black,-.07,.21,.012),xt(pt,Fr([[.235,-.473,-.064],[.212,-.535,-.094],[.165,-.565,-.124],[.13,-.566,-.138]],.032,.003,28,14),t.glowTube,-.07,.21,.012),Kt.push({c:B,arm:j,fg:pt}),U.scale.z>0&&m("chel",j,.12,-.36,0),u(B,[1,-.6,.2],.3,.25,.9)}let Ht=[];for(let U of y(I)){let B=s(U,.69,-.2,.275),j=[],nt=B;for(let[lt,pt]of[.17,.14,.11].entries()){let it=s(nt,lt?j[lt-1].len:0,0,0),Xt=.044-lt*.007;if(xt(it,bi(-.034,.034,0,Xt+.01,.006),t.black),xt(it,bi(.03,.04,Xt*.6,Xt+.012,.002),t.glowO),xt(it,Xe(Xt*.6,Xt*.5,pt,10),t.black,pt/2,0,0),lt<2){xt(it,hi(()=>Xt+.016,.03,pt-.016,-150,150,0,.02,.008),t.shell);for(let Jt of[.045,pt-.03])for(let bt of[-60,0,60])r(it,Jt,bt*Re,Xt+.017,1);n.bristles(it,.04,pt-.02,Xt+.014,10,.11,e)}else xt(it,qe(.02,pt*.55,Xt*.5,Xt+.012,.004),t.shell),xt(it,Fr([[pt*.5,0,0],[pt,-.02,0],[pt+.04,-.05,0]],Xt*.75,.003,16,10),t.glowO);j.push({j:it,len:pt}),nt=it}Ht.push(j),u(B,[1,-.3,.6],.32,.25,.9)}let St=s(M);u(T(St,-.38,.22,14,.85,.8),[0,-.3,0],.2,.3,.9);{xt(St,Xe(.12,.13,.22,16),t.black,-.47,.03,0);for(let U of[-.42,-.5])xt(St,qe(U-.012,U+.012,.1,.14,.004),U<-.45?t.orange:t.gunmetal);for(let U of[-1,1])xt(St,Xe(.02,.02,.24,10),t.black,-.44,.14,U*.12),xt(St,Xe(.008,.008,.22,8),t.steel,-.52,.14,U*.12),xt(St,Di([[-.3,-.06,U*.2],[-.42,-.1,U*.22],[-.56,-.02,U*.2],[-.66,.06,U*.18]],.014,32,8),t.black)}let at=s(M,-.42,.2,0);at.rotation.z=-.24;let Mt=s(at);Mt.scale.y=Si,xt(Mt,xs(Oo(Hr,zo+.02,U=>Ja(U)*.82,.03),{segs:64}),t.black),xt(Mt,Ts(xs(Oo(Hr-.06,zo+.08,U=>Ja(.04+U*.92)*.97,.03,12),{a0:134*Re,a1:226*Re,segs:6})),t.graphite);let Ft=.035,mt=.88,Rt=s(at);{let U=s(Rt);U.scale.y=Si;for(let B=0;B<5;B++){let j=-120+B*48+4;xt(U,hi(_n,Hr-.005,$e(Ft),j,j+40,.03,.04,.012),t.shell),r(U,$e(Ft*.5),(j+22)*Re,_n($e(Ft*.5))+.031,1.6,B===1?t.orange:t.black)}for(let B=-5;B<=5;B++)r(U,$e(Ft)+.024,B*20*Re,_n($e(Ft)+.024)+.031,1.2);a(U,$e(Ft*.55),64*Re,_n($e(Ft*.55))+.032,.03,.08,t.black)}u(Rt,[.3,1,0],.3,.1,.7,null,[.3,.8,0]),u(T(at,$e(Ft)-.01,_n($e(Ft))*.95,20,Si,-.6),[.2,.6,0],.25,.2,.85);let Tt=s(at);{let U=s(Tt);U.scale.y=Si,xt(U,hi(_n,$e(mt),$e(.945),-150,150,.03,.04,.012),t.shell),xt(U,hi(_n,$e(.952),zo-.004,-165,165,.03,.04,.012),t.shell);for(let B=-6;B<=6;B++)r(U,$e(mt)-.024,B*21*Re,_n($e(mt)-.024)+.031,1.2);for(let B=-5;B<=5;B++)r(U,$e(.93),B*24*Re,_n($e(.93))+.031,1.2);a(U,$e(.91),52*Re,_n($e(.91))+.032,.05,.06,t.orange)}u(Tt,[-1,.4,0],.32,.1,.7,null,[-.9,.4,0]);let Vt=.034,Dt=(U,B,j,nt,lt)=>{let pt=$e(nt),it=$e(lt);xt(U,hi(_n,pt,it,B-j,B+j,Vt,.04,.014),t.shell);let Xt=Math.round(Math.abs(it-pt)/.1);for(let Jt=1;Jt<Xt;Jt++){let bt=pt+(it-pt)*Jt/Xt;for(let ne of[-1,1])r(U,bt,(B+ne*(j-2.2))*Re,_n(bt)+Vt+.001,1.25)}},ae=(U,B,j,nt,lt)=>{let pt=$e(B-j),it=$e(B+j);xt(U,hi(_n,pt,it,nt,lt,Vt+.005,.046,.014),t.shell);let Xt=Math.max(2,Math.round((lt-nt)/8)),Jt=Math.sign(it-pt);for(let bt=0;bt<=Xt;bt++)for(let ne of[pt+Jt*.022,it-Jt*.022])r(U,ne,(nt+2+(lt-nt-4)*bt/Xt)*Re,_n(ne)+Vt+.006,1.25)},pe=(U,B,j)=>{let nt=xt(U,xs(Oo($e(Ft)+.01,$e(mt)-.01,lt=>Ja(Ft+lt*(mt-Ft))+.016,.012),{a0:B*Re,a1:j*Re,segs:Math.round((j-B)/2.5)}),t.canopy);d.push(nt)},Se=(U,B,j,nt,lt,pt)=>{for(let it=0;it<pt;it++){let Xt=nt+(lt-nt)*((it+e())/pt),Jt=$e(Xt),bt=(B+(it%2?1:-1)*(j-1)+(e()-.5)*3)*Re,ne=_n(Jt)+Vt-.004,G=-(.25+.5*e()),W=Math.cos(bt),Y=Math.sin(bt);n.spike(U,new gn(Jt,W*ne,Y*ne),new gn(Math.sin(G),Math.cos(G)*W,Math.cos(G)*Y),.2+.14*e(),.006)}},we=[.37,.63],De=$e(Ft),O=(Ja(Ft)+.03)*Si,Wt=s(at,De,O,0);{let U=s(Wt,-De,-O,0);U.scale.y=Si,pe(U,-54,54),Dt(U,0,5.5,Ft-.01,mt+.01);for(let B of we)ae(U,B,.028,-52,52);Se(U,0,5.5,Ft+.04,mt-.04,60)}m("canopy",Wt,-.5,.06,.3),u(Wt,[0,1,0],.55,0,.6,null,[0,.9,0]);let zt=[];for(let U of y(at)){let B=s(U);B.scale.y=Si;let j=s(B);pe(j,54,90),Dt(j,54,5.5,Ft-.01,mt+.01);for(let lt of we)ae(j,lt,.028,52,90);Se(j,54,5.5,Ft+.04,mt-.04,48),zt.push({g:j,w:[.1,.5],dy:.07,dz:.12}),u(j,[-.1,.4,1],.4,.1,.75,null,[-.1,.2,.9]);let nt=s(B);pe(nt,90,126),Dt(nt,106,5.5,Ft-.01,mt+.01);for(let lt of we)ae(nt,lt,.028,90,124);Se(nt,106,5.5,Ft+.04,mt-.04,52),xt(nt,hi(_n,$e(Ft),$e(mt),126,131,.012,.03,.006),t.graphite);for(let lt=0;lt<7;lt++){let pt=$e(Ft+.05+lt*.11);r(nt,pt,128.5*Re,_n(pt)+.014,2.2,lt%3===1?t.orange:t.gunmetal)}zt.push({g:nt,w:[.22,.64],dy:-.05,dz:.18}),u(nt,[-.1,0,1],.4,.1,.75,null,[-.1,-.1,.9])}let $t=s(at),Ct=[];{let U=S(s($t,0,.02,0),x,.9,"A");xt(U,Xe(.13,.13,1,24),t.graphite,-.8,0,0);for(let[j,nt,lt]of[[-.36,.3,t.black],[-.54,.38,t.gunmetal],[-.74,.42,t.black],[-.98,.42,t.orange],[-1.2,.38,t.black],[-1.4,.3,t.gunmetal]]){let pt=s(U,j,0,0);xt(pt,Zu(Math.round(nt*70),nt,nt*.9,.034,.14,6),lt),Ct.push({g:pt,home:pt.position.clone(),dir:x,d:(j+.85)*.5})}for(let j=0;j<8;j++){let nt=j/8*Math.PI*2;xt(U,Xe(.012,.012,.94,8),t.steel,-.8,Math.cos(nt)*.17,Math.sin(nt)*.17)}for(let j of[-1,1])for(let[nt,lt,pt,it,Xt]of[[.24,38,.15,t.black,1.2],[.47,70,.17,t.gunmetal,1],[.58,26,.12,t.black,-1.6],[.74,84,.13,t.graphite,1.3],[.31,98,.12,t.gunmetal,-1.4],[.52,8,.11,t.graphite,1.1],[.8,40,.1,t.gunmetal,-1.9]]){let Jt=$e(nt),bt=j*lt*Re,ne=_n(Jt)*.82+.012,G=s($t,Jt,Math.cos(bt)*ne*Si,Math.sin(bt)*ne);G.rotation.x=bt;let W=S(s(G),p,Xt,"A");xt(W,vi(Math.max(9,Math.round(pt*100)),pt,pt*.88,.024,pt*.28,pt>.1?5:0).rotateX(Math.PI/2),it),xt(W,new Ze(pt*.32,pt*.32,.05,16),t.gunmetal,0,.012,0),xt(W,new Ze(pt*.1,pt*.1,.07,10),t.steel,0,.02,0),Ct.push({g:G,home:G.position.clone(),dir:new gn(0,Math.cos(bt),Math.sin(bt)),d:.26+pt}),j>0&&nt===.47&&m("gears",W,0,.03,0)}for(let[j,[nt,lt,pt,it,Xt]]of[[.2,18,.34,10,8],[.26,76,.32,-14,8],[.34,-32,.4,12,10],[.44,44,.42,-6,10],[.5,100,.34,10,8],[.55,-68,.38,-14,9],[.6,14,.44,4,11],[.69,64,.36,-10,9],[.76,-22,.34,12,8],[.8,104,.28,6,7],[.42,-102,.36,-8,9],[.68,-94,.34,10,8],[.3,36,.26,70,6],[.62,-40,.28,-64,7],[.15,60,.24,30,6],[.16,-14,.26,-24,6],[.5,-16,.3,80,7],[.36,86,.3,60,7],[.72,28,.3,-70,7],[.84,-60,.24,20,6]].entries()){let Jt=$e(nt),bt=lt*Re,ne=_n(Jt)*.82+.06,G=s($t,Jt,Math.cos(bt)*ne*Si,Math.sin(bt)*ne);G.rotation.x=bt;let W=s(G);W.rotation.y=it*Re;let Y=S(s(W),x,j%2?2.2:-2.2,"A");xt(Y,Xe(.042,.042,pt,16),t.glowO),xt(Y,Ju(.056,.0135,Xt,pt*.8,260),t.glowHot,-pt*.4,0,0);for(let k of[-1,1])xt(Y,Xe(.074,.074,.036,18),t.black,k*pt*.47,0,0),xt(Y,qe(k*pt*.47-.008,k*pt*.47+.008,.073,.08,.002),t.gunmetal);xt(Y,Xe(.008,.008,pt+.07,8),t.steel);for(let k of[-1,1])xt(W,Sn(.03,.05,.1,.006),t.black,k*pt*.3,-.04,0);Ct.push({g:G,home:G.position.clone(),dir:new gn(0,Math.cos(bt),Math.sin(bt)),d:.3})}let B=(j,nt,lt,pt,it)=>{let Xt=[];for(let Jt=0;Jt<=6;Jt++){let bt=lt+(pt-lt)*Jt/6,ne=$e(bt),G=(j+nt*Math.sin(Jt/6*Math.PI))*Re,W=_n(ne)*.82+it;Xt.push([ne,Math.cos(G)*W*Si,Math.sin(G)*W])}return Xt};for(let[j,nt,lt,pt]of[[30,20,.14,.84],[-10,-26,.16,.8],[70,-18,.15,.86],[-56,22,.18,.82],[110,10,.2,.78],[-112,-10,.2,.8]])xt($t,Di(B(j,nt,lt,pt,.03),.02,64,8),t.glowTube);for(let[j,nt,lt,pt]of[[52,14,.13,.86],[-26,-18,.15,.84],[88,-16,.16,.82],[-80,12,.14,.86],[4,22,.2,.8]])xt($t,Di(B(j,nt,lt,pt,.026),.021,64,8),t.black);for(let[j,nt]of[[.22,40],[.4,10],[.5,70],[.62,30],[.76,60],[.36,100],[.3,-30],[.6,-60]]){let lt=$e(j),pt=nt*Re,it=_n(lt)*.82+.13,Xt=new Pr("#ff7a2a",.45,.75,2);Xt.position.set(lt,Math.cos(pt)*it*Si,Math.sin(pt)*it),$t.add(Xt)}}m("core",$t,-.76,.5,.18),u($t,[-.2,1,0],.3,.25,.85,null,[-.3,.8,0]);let le=s(at,zo+.04,-.12,0);{Co(le,new gn(-1,-.5,0)),xt(le,qe(-.02,.06,.04,.1,.01),t.black),xt(le,qe(.05,.062,.06,.1,.003),t.glowO);for(let U=0;U<3;U++){let B=U/3*Math.PI*2;xt(le,Xe(.024,.016,.1,10),t.black,.08,Math.cos(B)*.05,Math.sin(B)*.05)}}u(le,[-1,-.3,0],.3,.2,.85);for(let U of y(at))for(let B=0;B<4;B++){let j=$e(.22+B*.16),nt=136*Re,lt=_n(j)*.96,pt=.05-.004*B,it=S(s(U,j,Math.cos(nt)*lt*Si,Math.sin(nt)*lt),v,B%2?.9:-.9,"A");xt(it,vi(13,pt*1.35,pt*1.18,.022,pt*.4,4),t.graphite,0,0,-.016),xt(it,bi(-.016,.026,0,pt,pt*.25),t.black),xt(it,bi(.024,.032,pt*.62,pt*.88,.003),B===1?t.glowO:t.gunmetal),u(it,[0,-.2,1],.3,.3,.9)}for(let U of _){let B=s(U);for(let[j,nt]of[.38,.14,-.1,-.3].entries()){let lt=104*Re,pt=xn(nt)*.95,it=S(s(B,nt,Math.cos(lt)*pt*Mi-.02,Math.sin(lt)*pt),v,j%2?1:-1),Xt=.058;xt(it,vi(15,Xt*1.35,Xt*1.18,.024,Xt*.4,4),t.graphite,0,0,-.02),xt(it,bi(-.02,.03,0,Xt,Xt*.25),t.black),xt(it,bi(.028,.036,Xt*.62,Xt*.88,.003),j===2?t.orange:t.gunmetal),xt(it,sh(Xt*.14,Xt*.14,.1,12),t.steel,0,0,.02)}for(let j of[.48,.24,0]){let nt=s(B,j-.12,-.24,xn(j)*.78);xt(nt,Xe(.02,.02,.16,12),t.black),xt(nt,Xe(.008,.008,.16,8),t.steel,.12,0,0)}for(let j of[.06,.32]){let nt=53*Re,lt=xn(j)*.97,pt=s(B,j,Math.cos(nt)*lt*Mi,Math.sin(nt)*lt);pt.rotation.x=nt,S(pt,p,1.3),xt(pt,vi(12,.04,.034,.018,.01).rotateX(Math.PI/2),t.graphite),xt(pt,new Ze(.016,.016,.03,12),j>.2?t.orange:t.gunmetal)}xt(B,Di([[.6,0,.42],[.3,-.05,.47],[0,-.06,.46],[-.3,-.02,.4]],.014,48,8),t.black),xt(B,Di([[.55,-.16,.38],[.25,-.2,.42],[-.05,-.2,.4],[-.32,-.12,.3]],.012,48,8),t.graphite)}let Yt=(U,B,j)=>{let nt=s(U),lt=new Map,pt=new fe,it=new fe,Xt=new fe,Jt=new fe,bt=(W,Y,k=null)=>{let b=k?W.applyMatrix4(k):W;lt.has(Y)||lt.set(Y,[]),lt.get(Y).push(b.applyMatrix4(Jt))},ne=(W,Y,k)=>new fe().makeTranslation(W,Y,k),G=[W=>{bt(Xe(.016*W,.016*W,.07*W,12),t.black,ne(0,.02*W,0)),bt(Xe(.006*W,.006*W,.06*W,8),t.steel,ne(.06*W,.02*W,0)),bt(Sn(.018*W,.024*W,.022*W,.004*W),e()<.1?t.orange:t.graphite,ne(.095*W,.02*W,0))},W=>bt(Di([[-.06*W,.005,0],[-.02*W,.045*W,.015*W],[.03*W,.05*W,.03*W],[.07*W,.008,.035*W]],.008*W,16,6),e()<.8?t.black:t.graphite),W=>{bt(Sn(.1*W,.008,.066*W,.003),t.pcb,ne(0,.004,0));for(let Y=0;Y<4;Y++)bt(Sn(.018*W,.008,.016*W,.002),t.black,ne((-.03+Y%2*.04)*W,.011,(Y<2?-.015:.015)*W));for(let Y=0;Y<6;Y++)bt(new Ai(.005*W,.003,.008*W),t.steel,ne((-.04+Y*.016)*W,.009,.028*W))},W=>{bt(Sn(.07*W,.01,.024*W,.005),t.black,ne(0,.005,0)),bt(new Ze(.008*W,.008*W,.008,10),t.steel,ne((e()-.5)*.04*W,.012,0))},W=>{bt(vi(10+Math.floor(e()*6),.034*W,.027*W,.012,.006).rotateX(Math.PI/2),t.graphite,ne(0,.012,0)),bt(new Ze(.01*W,.01*W,.02,10),e()<.15?t.orange:t.gunmetal,ne(0,.016,0))},W=>{let Y=3+Math.floor(e()*2);for(let k=0;k<Y;k++){let b=(k-(Y-1)/2)*.012*W;bt(Di([[-.08*W,.006,b],[-.02*W,.022*W,b*1.4],[.04*W,.018*W,b*1.2],[.09*W,.006,b]],.0045*W,16,6),k%3===2?t.graphite:t.black)}},W=>{bt(Sn(.04*W,.03*W,.034*W,.006*W),e()<.5?t.graphite:t.black,ne(0,.015*W,0)),bt(new Ze(.007*W,.007*W,.01,6),t.steel,ne(.006*W,.032*W,.004*W))}];for(let W=0;W<B;W++){let[Y,k,b,w]=j(W);Jt=pt.makeTranslation(Y,k,b).clone().multiply(it.makeRotationX(w)).multiply(Xt.makeRotationY(e()*Math.PI*2)),G[Math.floor(e()*G.length)](.85+e()*.6)}for(let[W,Y]of lt)xt(nt,Ku(Y),W);return nt},ce=()=>e()<.5?-1:1,D=(U,B,j,nt)=>[U,Math.cos(B)*j*nt,Math.sin(B)*j,B],A=Yt(I,270,U=>{let B=U%6;if(B<3){let nt=-.2+e()*.86;return D(nt,ce()*(99+e()*36)*Re,xn(nt)*(.9+e()*.06),Mi)}if(B===3){let nt=-.16+e()*.8;return D(nt,ce()*(50+e()*6)*Re,xn(nt)*.95,Mi)}if(B===4){let nt=.36+e()*.36;return D(nt,(180+(e()-.5)*120)*Re,xn(nt)*(.8+e()*.1),Mi)}let j=-.16+e()*.74;return D(j,(e()-.5)*14*Re,xn(j)*.92,Mi)});u(A,[0,-.2,0],.04,.6,1,null,[0,-.1,0]);let _t=Yt(at,150,U=>{if(U%4<3){let nt=Ft+.02+e()*(mt-Ft-.04),lt=$e(nt);return D(lt,(e()-.5)*140*Re,_n(lt)*(.84+e()*.03),Si)}let B=Ft+e()*(mt-Ft),j=$e(B);return D(j,ce()*(e()<.5?126+e()*10:76+e()*4)*Re,_n(j)*.95,Si)});u(_t,[-.2,.3,0],.06,.6,1,null,[-.1,.1,0]);let kt=[];for(let[U,B]of _.entries())jf.forEach((j,nt)=>{let lt=hy(j,t,n,nt,d,U);lt.mount.position.set(...j.m),B.add(lt.mount),kt.push({side:U,idx:nt,name:sy[U*4+nt],L:j,...lt}),U===1&&nt===0&&(m("hipR1",lt.coxa,0,.06,0),m("femR1",lt.fem,.4,.08,0),m("kneeR1",lt.tib,0,0,.08),m("pistonR1",lt.pis,j.Lt*.62,0,.06),m("footR1",lt.foot,0,0,.05))});n.flush();let Pt=s(l),Qt=[],ee=(U,B,j,nt,lt)=>{let pt=new gn(e()*2-1,e()*1.6-.3,e()*2-1);pt.x*=1.5,pt.normalize();let it=nt+(lt-nt)*e();U.position.set(B[0]+pt.x*j,B[1]+pt.y*j,B[2]+pt.z*j),U.rotation.set(e()*6.28,e()*6.28,e()*6.28),Pt.add(U),Qt.push({obj:U,home:U.position.clone(),q0:U.quaternion.clone(),dir:pt,dist:it,spin:new gn(e()-.5,e()-.5,e()-.5).normalize(),ang:1+e()*2.5,s:e()*.15})},Lt=[[.4,0,0],[-1,.3,0],[0,.5,0]],It=()=>Lt[Math.floor(e()*Lt.length)];for(let U=0;U<34;U++){let B=new Ae,j=.016+e()*.03;xt(B,new Ke(j,20,14),t.black),U%9===0&&xt(B,new ni(j*1.02,j*.22,8,24),t.orange),ee(B,It(),.25,1.4,3.6)}for(let U=0;U<12;U++){let B=new Ae;U%3===0?(xt(B,Xe(.028,.028,.09,20),t.orange),xt(B,Xe(.03,.03,.028,20),t.black,-.055,0,0)):(xt(B,Xe(.013,.013,.08,12),t.steel,.04,0,0),xt(B,Xe(.026,.026,.024,6),t.black)),ee(B,It(),.2,1.2,3.2)}for(let U=0;U<6;U++){let B=new Ae;xt(B,Ts(Sn(.1+e()*.06,.06+e()*.04,.08+e()*.05,.01)),t.orange),xt(B,Sn(.03,.03,.06,.008),t.black,.06,.03,0),ee(B,It(),.2,1.4,3)}for(let U=0;U<6;U++){let B=new Ae;xt(B,Yn(0,.16+e()*.08,.2,.025,0,50+e()*40,3,.01),t.shell),ee(B,It(),.3,1,2.6)}for(let U=0;U<10;U++){let B=new Ae;U%2?xt(B,vi(12,.05,.042,.016,.012),t.graphite):xt(B,bi(-.006,.006,.02,.04,.003),U%4===0?t.orange:t.steel),ee(B,It(),.25,1,3)}let te=new ln,de=[0,0,0],K=({explode:U=0,spinT:B=0,spinA:j=B,t:nt=0,sub:lt={},feet:pt=null,tuck:it=0,reach:Xt=1,palp:Jt=.4}={})=>{let bt=Sr(U,0,1),ne=sn(bt,.45,1),G=lt.eyes||0,W=lt.head||0,Y=lt.abdomen||0;for(let b of h){let w=sn(bt,b.s,b.f);b.obj.position.copy(b.home).addScaledVector(b.dir,b.dist*w).addScaledVector(b.far,ne*Xt),b.spin&&b.obj.quaternion.copy(b.q0).multiply(te.setFromAxisAngle(b.spin.axis,b.spin.ang*w))}for(let b of E)b.obj.quaternion.copy(b.q0).multiply(te.setFromAxisAngle(b.axis,b.rate*(b.clock==="A"?j:B)*Math.PI*2*.25));{let b=Math.max(sn(G,0,.75),.6*sn(bt,.2,.8));dt.forEach((z,H)=>{let X=H===1?b:b*.8;for(let st of z)st.o.position.copy(st.home),st.o.quaternion.copy(st.q0),st.o.position.x+=st.off*.75*X,st.blade?(st.o.position.y*=1+.6*X,st.o.position.z*=1+.6*X,st.o.quaternion.multiply(te.setFromAxisAngle(x,1.1*X+.25*X*Math.sin(B*2)))):st.spin&&st.o.quaternion.multiply(te.setFromAxisAngle(x,st.spin*X*(1+.35*B)))});let w=sn(G,.25,.85);for(let z of Zt)z.sw.rotation.set(0,(z.k%2?.7:-.6)*w*Math.sin(B*1.6+z.k),(z.k%3?.4:-.5)*w)}{let b=sn(W,0,.5),w=sn(W,.15,.65);$.forEach(z=>{z.position.y+=.16*b,z.position.z+=.1*b,z.rotation.set(-.35*b,0,0)}),Z.forEach(z=>{z.position.y-=.02*w,z.position.z+=.12*w}),et.position.y+=.1*b,L.position.x+=.08*w,L.position.y+=.16*w,L.rotation.z=.35*w+.4*sn(bt,.1,.75),q.position.x+=.2*sn(W,.25,.75);for(let z of Gt)z.position.x+=.2*sn(W,.25,.75);for(let z of Zt)z.p.position.x+=.2*sn(W,.25,.75);oe.position.y-=.05*w}let k=sn(W,.3,.8);Kt.forEach((b,w)=>{b.arm.rotation.z=.08*Math.sin(nt*3.1+w*1.7)+.32*k,b.arm.rotation.x=-.36*k,b.fg.rotation.z=.62*k*(.82+.18*Math.sin(B*3+w*Math.PI)),b.fg.rotation.x=-.3*k}),Ht.forEach((b,w)=>{let z=Sr(Jt+.6*k,0,1.4),H=Math.sin(nt*2.3+w*2.2)*.12+Math.sin(nt*5.1+w)*.05;b[0].j.rotation.set(0,0,-1+.9*z+H),b[1].j.rotation.set(0,0,-1.1+.3*z-H*.7),b[2].j.rotation.set(0,0,-.5-.4*z+H*.5),b[0].j.rotation.y=(w?1:-1)*.12*k});{let b=sn(Y,0,.45),w=sn(Y,.2,.75);Wt.rotation.z=-1.15*b-.5*sn(bt,0,.6),Wt.position.y+=.08*b,zt.forEach(H=>{let X=sn(Y,H.w[0],H.w[1]);H.g.position.y+=H.dy*X,H.g.position.z+=H.dz*X});let z=sn(Y,.32,.85);$t.position.y+=.34*z,$t.position.x-=.05*z;for(let H of Ct)H.g.position.copy(H.home).addScaledVector(H.dir,H.d*z)}for(let b of Qt){let w=Math.pow(sn(bt,b.s,.95),.75);b.obj.position.copy(b.home).addScaledVector(b.dir,b.dist*w*Xt),b.obj.quaternion.copy(b.q0).multiply(te.setFromAxisAngle(b.spin,b.ang*w+.9*B*ne));let z=sn(bt,b.s*.5,b.s*.5+.08);b.obj.scale.setScalar(Math.max(1e-4,z)),b.obj.visible=z>.001}for(let b of kt){let w=b.side*4+b.idx,z=pt?pt[w]:ry(w),H=ay(w);for(let st=0;st<3;st++)de[st]=ny(z[st],H[st],it);let X=cy(b.L,[de[0],de[1],b.side===0?-de[2]:de[2]]);b.pose(X,bt,B,b.side===1&&b.idx===0&&lt.leg||0,ne*Xt)}};return K({}),l.traverse(U=>{U.isMesh&&U.material&&(U.material.transparent||U.material.transmission>0)&&(U.castShadow=!1,d.includes(U)||d.push(U))}),{root:l,pose:K,clear:d,M:t,anchors:f,legs:kt}}function hy(i,t,e,n,s,r=0){let{grp:o,bolt:a,seam:c,tab:l,wheelZ:h}=e,u=li(31+n*7+r*3),d=new Ae,f=o(d),m=o(f);xt(m,Ts(new Ze(.088,.094,.16,8)),t.black),xt(m,Kf(.062,.076,.06,.094,.004),t.orange),xt(m,Kf(.074,.09,0,.046,.006),t.graphite),xt(m,Ts(Sn(i.Lc+.06,.1,.11,.008)),t.graphite,i.Lc/2,0,0),xt(m,Yn(0,i.Lc+.02,.072,.022,-70,70,3,.008),t.shell,0,-.004,0);let y=i.Lf,x=o(f,i.Lc,0,0),p=h(x,.09,.2,!1,n%2?0:16),v=o(x),M=o(v);xt(v,Xe(.04,.034,y,12),t.black,y/2,0,0),xt(M,Yn(.1,y*.56,.112,.032,-34,124,5,.018),t.shell),xt(M,Yn(.1,y*.56,.112,.032,-124,-102,1,.012),t.shell),xt(v,Yn(.12,y*.54,.08,.02,-104,-32,3,.006),t.graphite),xt(M,Yn(.11,y*.55,.112,.03,-99,-37,3,.014),t.shell);{let q=-68*Re,ot=(At,wt)=>new fe().makeTranslation(At,Math.cos(q)*wt,Math.sin(q)*wt).multiply(new fe().makeRotationX(q));xt(v,Xe(.018,.018,y*.22,10),t.black,y*.24,Math.cos(q)*.094,Math.sin(q)*.094),xt(v,Xe(.007,.007,y*.2,8),t.steel,y*.42,Math.cos(q)*.094,Math.sin(q)*.094);for(let[At,wt]of[.17,.3,.44].entries())e.decal(v,vi(10,.03,.024,.012,.006).rotateX(Math.PI/2),t.gunmetal,ot(y*wt,.086-.004*At).multiply(new fe().makeTranslation(0,0,At%2?.03:-.03))),e.decal(v,new Ze(.01,.01,.024,10),At===1&&n%2===0?t.orange:t.black,ot(y*wt,.09).multiply(new fe().makeTranslation(0,0,At%2?.03:-.03)));e.decal(v,Sn(.06,.02,.028,.005),t.black,ot(y*.12,.088))}xt(M,Yn(y*.6,y-.09,.1,.03,-124,124,6,.016),t.shell),xt(v,qe(y*.545,y*.615,.06,.104,.004),t.black),xt(M,Yn(.15,y*.52,.126,.03,-40,40,2,.014,.01),t.shell);for(let q of[.18,y*.48])for(let ot of[-30,30])a(M,q,ot*Re,.128);for(let q of[y*.66,y-.13])for(let ot of[-62,62])a(M,q,ot*Re,.102);for(let q of[-1,1])c(M,y*.63,y-.12,q*92*Re,.1);if(n===0||n===2)for(let q of[-1,1])xt(M,Yn(.2,y*.47,.116,.02,q>0?70:-96,q>0?96:-70,2,.004),t.black);else for(let q of[-1,1])l(M,y*.78,q*84*Re,.102,.036,.1,t.black,.012);xt(v,Xe(.027,.027,y*.46,12),t.black,y*.33,-.104,0),xt(v,qe(y*.52,y*.555,.027,.034,.003),t.gunmetal,0,-.104,0),xt(v,Xe(.011,.011,y*.36,8),t.steel,y*.7,-.104,0);for(let q of[.1,.9])xt(v,Sn(.04,.03,.04,.008),t.graphite,y*q,-.098,0);xt(v,Di([[.06,-.05,-.1],[y*.3,-.085,-.124],[y*.7,-.085,-.12],[y-.05,-.05,-.1]],.009,24,6),n%2?t.graphite:t.black);for(let q=0;q<4;q++)e.decal(v,Sn(.05,.026,.02,.005),q%2?t.graphite:t.black,new fe().makeTranslation(y*(.2+q*.1),-.07,.112));for(let q of[-1,1])xt(v,Ts(Sn(y*.2,.05,.026,.006)),t.black,y*.8,-.02,q*.1),xt(v,sh(.016,.016,.02,10),t.gunmetal,y*.72,-.02,q*.115);let _=i.Lt,E=o(x,y,0,0),S=h(E,.084,.19,!1,n%2?14:0),g=o(E),T=o(g);xt(g,Xe(.032,.026,_*.5,10),t.black,_*.25,0,0),xt(T,Yn(.09,_*.42,.094,.028,-30,122,5,.016),t.shell),xt(T,Yn(.09,_*.42,.094,.028,-122,-100,1,.01),t.shell),xt(g,Yn(.11,_*.4,.066,.016,-102,-28,3,.006),t.graphite);{let q=-66*Re;xt(g,Xe(.014,.014,_*.18,10),t.black,_*.2,Math.cos(q)*.078,Math.sin(q)*.078),xt(g,Xe(.006,.006,_*.14,8),t.steel,_*.33,Math.cos(q)*.078,Math.sin(q)*.078),e.decal(g,vi(9,.024,.019,.01,.005).rotateX(Math.PI/2),t.gunmetal,new fe().makeTranslation(_*.34,Math.cos(q-.4)*.07,Math.sin(q-.4)*.07).multiply(new fe().makeRotationX(q-.4)))}xt(T,Yn(.13,_*.38,.106,.026,-36,36,2,.012,.008),t.shell);for(let q of[.16,_*.36])for(let ot of[-24,24])a(T,q,ot*Re,.108);for(let q of[-1,1])c(T,.14,_*.38,q*70*Re,.094);if(n===1||n===3)for(let q of[-1,1])l(T,_*.26,q*92*Re,.094,.034,.12,t.black,.012);xt(g,Xe(.014,.014,_*.3,8),t.black,_*.24,-.104,0),xt(g,qe(_*.42,_*.49,.05,.08,.006),t.black),xt(T,Yn(_*.49,_*.645,.094,.026,-150,150,8,.014),t.shell),xt(T,Yn(_*.67,_*.83,.09,.026,-150,150,8,.014),t.shell);for(let q of[_*.51,_*.625,_*.69,_*.81])for(let ot of[-60,0,60])a(T,q,ot*Re,.095);let I=o(g);xt(I,Xe(.04,.04,_*.2,16),t.black,_*.58,0,0),xt(I,qe(_*.62,_*.645,.039,.047,.002),n===0||n===3?t.orange:t.gunmetal),xt(I,qe(_*.49,_*.5,.036,.046,.002),t.steel),xt(I,Xe(.015,.015,_*.22,10),t.steel,_*.76,0,0),xt(I,Ju(.028,.0035,6+n,_*.15,200),t.graphite,_*.685,0,0);for(let q of[-1,1])xt(I,Di([[_*.5,.02,q*.024],[_*.6,.036,q*.044],[_*.72,.028,q*.03]],.004,16,6),t.black);xt(T,qe(_*.835,_*.9,.05,.084,.006),t.shell),xt(g,qe(_*.86,_*.875,.083,.088,.002),t.black),xt(g,Xe(.026,.024,_*.12,10),t.black,_*.94,0,0);let C=i.Lr,F=o(E,_,0,0),P=h(F,.062,.14,!1),N=o(F),$=o(N);if(xt(N,Ts(Fr([[.02,0,0],[C*.5,-.004,0],[C-.03,0,0]],.036,.024,12,6)),t.black),xt($,Yn(.07,C*.7,.066,.022,-128,128,6,.012),t.shell),n%2===0)for(let q of[-1,1])l($,C*.42,q*90*Re,.066,.04,C*.4,t.black,.012);xt(N,qe(C*.7,C*.76,.03,.064,.004),t.black),xt($,Yn(C*.76,C-.03,.06,.02,-140,140,6,.01),t.shell);for(let q of[.1,C*.6])a($,q,0,.068);let Z=o(F,C,0,0);xt(Z,Fr([[-.03,0,0],[0,0,0],[.04,0,0]],.09,.048,12,16),t.shell),xt(Z,qe(.034,.05,.026,.048,.003),t.black),xt(Z,Fr([[.044,0,0],[.062,0,0],[.082,0,0]],.034,.003,12,12),t.glowO);let et=[],L=(q,ot,At,wt,re,dt)=>{let Gt=o(q);xt(Gt,qe(ot,At,wt,re,.004),t.glowO);for(let Zt=0;Zt<6;Zt++)e.decal(Gt,Sn(At-ot+.004,.012,.016,.003),t.black,new fe().makeRotationX(Zt/6*Math.PI*2).multiply(new fe().makeTranslation((ot+At)/2,re-.003,0)));et.push({g:Gt,seg:dt,dir:dt%2?-1:1})};L(v,.07,.106,.07,.122,0),L(v,y-.1,y-.068,.07,.114,1),L(g,.062,.096,.062,.106,1),L(g,_*.44,_*.47,.06,.092,2),L(g,_*.9,_*.93,.04,.08,3),L(N,.044,.072,.04,.08,3),e.bristles(m,0,i.Lc+.02,.09,20,.17,u,[.3,.8],.006),e.bristles(M,.12,y-.1,.118,52,.2,u,[.45,.9],.0062),e.bristles(T,.1,_*.42,.1,30,.19,u,[.45,.9],.0062),e.bristles(T,_*.5,_*.82,.096,26,.18,u,[.45,.9],.006),e.bristles($,.08,C-.03,.07,36,.16,u,[.45,.9],.0055);for(let q of[m,p,S,P])q.traverse(ot=>ot.isMesh&&ot.material===t.orange&&(ot.material=t.glowO));for(let q of[v,g,N])q.scale.set(1,1.6,1.6);for(let q of[p,S,P])q.scale.setScalar(1.3);m.scale.setScalar(1.34);let ct=.16;return{mount:d,coxa:m,fem:x,tib:E,tar:F,pis:I,foot:Z,pose(q,ot,At,wt,re){let dt=sn(ot,.4,1);f.rotation.y=-q.yaw,x.rotation.z=q.fem,E.rotation.z=q.tib,F.rotation.z=q.tar;let Gt=sn(wt,0,.35),Zt=sn(wt,.12,.5),oe=sn(wt,.26,.66),Kt=sn(wt,.38,.8),Ht=sn(wt,.5,1);d.position.set(i.m[0],i.m[1]-.05*Gt-.1*dt*re,i.m[2]+.3*Gt+.55*dt*re+.15*dt),x.position.x=i.Lc+ct*.6*dt+.14*Gt,v.position.set(0,.18*Zt,.06*Zt),E.position.x=y+ct*dt+.24*Zt,g.position.set(0,-.12*oe,.05*oe),I.position.x=.3*Kt+.1*dt,F.position.x=_+ct*dt+.22*oe+.12*Kt,N.position.x=.14*Ht,M.position.set(0,.1*sn(wt,.18,.55),.03*sn(wt,.18,.55)),T.position.set(0,.09*sn(wt,.32,.7),.03*sn(wt,.32,.7)),$.position.set(0,.07*sn(wt,.46,.88),.02*sn(wt,.46,.88)),Z.position.x=C+.28*Ht+.08*dt;let St=7*At;p.rotation.z=St*Gt+1.5*St*dt,S.rotation.z=-1.3*St*Zt-1.2*St*dt,P.rotation.z=1.6*St*oe+St*dt,m.rotation.y=.9*St*Gt,Z.rotation.x=-2*St*Ht-1.4*St*dt;let at=[Gt,Zt,oe,Ht];for(let Mt of et)Mt.g.rotation.x=Mt.dir*(1.4*St*at[Mt.seg]+.8*St*dt)}}}var gh=i=>{let t=Math.min(1,Math.max(0,i));return t*t*t*(t*(t*6-15)+10)},ja=(i,t,e)=>Math.min(e,Math.max(t,i)),En=(i,t,e)=>gh((i-t)/(e-t)),je=i=>i*ju,sp=-1.28,as=new ye(.35,-.03,0),mh=29,o0=36,Ka=.1,ko=.7,fn=i=>.3+.6*Math.pow(Math.sin(ja((i+1.42)/1.36,0,1)*Math.PI/2),1.25),uy=new ye(.42,.12,0),dy=new ye(.55,0,0),Ho=i=>gh(i),fy=1.07,rp=i=>Math.pow(Math.max(0,1-Math.pow(ja((i-(fy-.22))/.22,0,1),3.2)),1/3.2),a0=i=>1.03-.3*Ho((i-.22)/.86),op=i=>-.64+.74*Ho((i-.1)/.95),py=i=>(a0(i)+op(i))/2,tp=i=>(a0(i)-op(i))/2*rp(i),my=i=>(.62-.18*Ho((i-.4)/.65))*rp(i),gy=1,ap=i=>Math.pow(Math.max(0,1-Math.pow(ja((i-(gy-.2))/.2,0,1),3.2)),1/3.2),xy=i=>.26+.28*Ho((i+.3)/.6)-.05*Ho((i-.6)/.35),_y=()=>.2,ep=i=>(xy(i)+.2)*ap(i),vy=i=>(.6-.05*Ho((i-.3)/.6))*ap(i);function np(i,t,e,n,s=!0){let r=2/n,o=s?1:-1,a=f=>Math.sign(f)*Math.pow(Math.abs(f),r),c=(f,m)=>new ye(f,i(f)+o*t(f)*a(Math.cos(m)),e(f)*a(Math.sin(m))),l=(f,m)=>{let x=c(f+1e-4,m).sub(c(f-1e-4,m)),p=c(f,m+1e-4).sub(c(f,m-1e-4)),v=new ye().crossVectors(x,p),M=c(f,m),_=new ye(0,M.y-i(f),M.z);return v.lengthSq()<1e-14?_.normalize():(v.normalize(),v.dot(_)<0&&v.negate(),v)},h=(f,m)=>{let y=o*(m-i(f))/Math.max(1e-6,t(f));return y>=1?0:y<=-1?Math.PI:Math.acos(Math.sign(y)*Math.pow(Math.abs(y),n/2))},u=40;return{P:c,N:l,angAt:h,at:(f,m,y)=>{let x=t(f),p=e(f),v=0,M=[0],_=o*x,E=0;for(let F=1;F<=u;F++){let P=m*F/u,N=o*x*a(Math.cos(P)),$=p*a(Math.sin(P));v+=Math.hypot(N-_,$-E),M.push(v),_=N,E=$}let S=Math.min(1,Math.abs(y))*v,g=1;for(;g<u&&M[g]<S;)g++;let T=(S-M[g-1])/Math.max(1e-9,M[g]-M[g-1]),I=m*(g-1+T)/u,C=Math.abs(y)>1?(Math.abs(y)-1)*m:0;return Math.sign(y)*(I+C)}}}var ip=(i,t,e)=>{for(let n=0;n<48;n++){let s=(t+e)/2;i(s)?t=s:e=s}return t};function cp({seed:i=41}={}){let t=bf();t.tooth=new ii({color:"#f4f3f1",vertexColors:!0,roughness:.1,metalness:.3,transmission:.12,thickness:.26,ior:1.52,clearcoat:1,clearcoatRoughness:.02,specularIntensity:1,envMapIntensity:3.2,attenuationColor:"#e6e0da",attenuationDistance:.5}),t.toothTip=new bn({color:"#000000",emissive:"#ff8a34",emissiveIntensity:2.6}),t.fin=t.membrane.clone(),t.fin.opacity=.72,t.fin.color.set("#e8eaec"),t.finEdge=new ii({color:"#ffffff",vertexColors:!0,transparent:!0,depthWrite:!1,side:ze,emissive:"#ff6a1c",emissiveIntensity:.75,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),t.finVein=new bn({color:"#7a8087",roughness:.5,metalness:.2,transparent:!0,opacity:.5}),t.glow=new bn({color:"#000000",emissive:"#ff6418",emissiveIntensity:2.4}),t.coil=new bn({color:"#140a04",emissive:"#ff7420",emissiveIntensity:3.2,roughness:.4}),t.bezel=new bn({color:"#000000",emissive:"#ff8a30",emissiveIntensity:5.5}),t.lining=new bn({color:"#0b0c0e",roughness:.6,metalness:.25,envMapIntensity:.35}),t.flank=new ii({color:"#ffffff",roughness:.03,metalness:0,transmission:1,thickness:.06,ior:1.45,clearcoat:1,clearcoatRoughness:.02,specularIntensity:1,envMapIntensity:1.15}),t.glint=new an({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1}),t.glintSoft=new an({color:"#ffffff",transparent:!0,opacity:.26,depthWrite:!1});let e=li(i),n=li(i+977),s=new Ae,r=[],o={},a=(G,W,Y,k,b)=>{o[G]||(o[G]={obj:W,at:new ye(Y,k,b)})},c=(G,W=0,Y=0,k=0,b="")=>{let w=new Ae;return w.position.set(W,Y,k),b&&(w.name=b),G.add(w),w},l=G=>[1,-1].map(W=>{let Y=new Ae;return Y.scale.z=W,G.add(Y),Y}),h=()=>{let G=new Map,W=new fe,Y=(w,z,H=null)=>{let X=H?w.applyMatrix4(H):w;G.has(z)||G.set(z,[]),G.get(z).push(X.applyMatrix4(W))},k=(w,z,H)=>new fe().makeTranslation(w,z,H),b=[w=>{Y(hn(.016*w,.016*w,.07*w,14),t.black,k(0,.02*w,0)),Y(hn(.006*w,.006*w,.06*w,8),t.steel,k(.06*w,.02*w,0)),Y(Ni(.018*w,.024*w,.022*w,.004*w),e()<.25?t.steel:t.graphite,k(.095*w,.02*w,0))},w=>Y(Kn([[-.06*w,.005,0],[-.02*w,.045*w,.015*w],[.03*w,.05*w,.03*w],[.07*w,.008,.035*w]],.008*w,20,8),e()<.8?t.black:t.graphite),w=>{Y(Ni(.1*w,.008,.066*w,.003),t.pcb,k(0,.004,0));for(let z=0;z<4;z++)Y(Ni(.018*w,.008,.016*w,.002),t.black,k((-.03+z%2*.04)*w,.011,(z<2?-.015:.015)*w))},w=>{Y(Or(10+Math.floor(e()*6),.034*w,.027*w,.012,.006).rotateX(Math.PI/2),e()<.15?t.steel:t.graphite,k(0,.012,0)),Y(new Ze(.01*w,.01*w,.02,12),t.gunmetal,k(0,.016,0))},w=>{Y(Ni(.04*w,.03*w,.034*w,.006*w),e()<.5?t.graphite:t.black,k(0,.015*w,0)),Y(new Ze(.007*w,.007*w,.01,6),t.steel,k(.006*w,.032*w,.004*w))},w=>{Y(hn(.02*w,.02*w,.05*w,14),t.gunmetal,k(0,.02*w,0)),Y(hn(.024*w,.024*w,.012*w,14),e()<.4?t.steel:t.black,k(.028*w,.02*w,0))},w=>{Y(hn(.022*w,.022*w,.03*w,14).rotateZ(Math.PI/2),t.black,k(0,.015*w,0)),Y(hn(.012*w,.012*w,.012*w,10).rotateZ(Math.PI/2),t.steel,k(0,.032*w,0))}];return{drop(w,z,H){let X=new ln().setFromUnitVectors(new ye(0,1,0),z.clone().normalize());W=new fe().compose(w,X.multiply(new ln().setFromAxisAngle(new ye(0,1,0),e()*Math.PI*2)),new ye(1,1,1)),b[Math.floor(e()*b.length)](H)},into(w){for(let[z,H]of G)qt(w,yi(H),z)}}},u=hn(.012,.012,.02,12),d=hn(.0055,.0055,.026,6),f=(G,W,Y,k,b,w,{off:z=0,rv:H=4,res:X=.032,bulge:st=0}={})=>{let ht=typeof k=="function"?k:(Oe,R)=>{let[[Q,gt],[V,rt],[Ut,Et],[J,Ot]]=k,Bt=Q+(V-Q)*Oe,ue=gt+(rt-gt)*Oe,Ie=J+(Ut-J)*Oe,Me=Ot+(Et-Ot)*Oe;return[Bt+(Ie-Bt)*R,ue+(Me-ue)*R]},ut=!1,vt=(Oe,R)=>{let Q=ut?1-R:R,[gt,V]=ht(Oe,Q);return W(gt,V).addScaledVector(Y(gt,V),z+st*Math.pow(Math.max(0,Math.sin(Math.PI*Oe)*Math.sin(Math.PI*Q)),.6))},ft=.001,[Nt,ie]=ht(.5,.5),ge=vt(.5+ft,.5).sub(vt(.5-ft,.5)),xe=vt(.5,.5+ft).sub(vt(.5,.5-ft));new ye().crossVectors(ge,xe).dot(Y(Nt,ie))<0&&(ut=!0);let he=vt(0,.5).distanceTo(vt(1,.5)),se=vt(.5,0).distanceTo(vt(.5,1)),me=new Ae;if(G.add(me),qt(me,rh(vt,[0,1],[0,1],b,Math.max(3,Math.ceil(he/X)),Math.max(3,Math.ceil(se/X)),null),w),H){let Oe=[[.1,.22],[.9,.22],[.9,.78],[.1,.78]];H>4&&he>.3&&Oe.push([.5,.22],[.5,.78]);let R=[],Q=[];for(let[gt,V]of Oe){let[rt,Ut]=ht(gt,V),Et=W(rt,Ut),J=Y(rt,Ut);Et.addScaledVector(J,z+st*Math.pow(Math.max(0,Math.sin(Math.PI*gt)*Math.sin(Math.PI*V)),.6));let Ot=new fe().compose(Et,new ln().setFromUnitVectors(new ye(1,0,0),J),new ye(1,1,1));R.push(u.clone().applyMatrix4(Ot)),Q.push(d.clone().applyMatrix4(Ot))}qt(me,yi(R),t.steel),qt(me,yi(Q),t.graphite)}return me},m=(G,W,Y,k,b,w,z,H,X=.06)=>{let st=W(k,b),ht=Y(k,b),ut=c(G);return ut.position.copy(st).addScaledVector(ht,-X),ut.quaternion.setFromUnitVectors(new ye(0,0,1),ht),qt(ut,Or(z,w,w*.85,.035,w*.22,w>.08?5:0),H),qt(ut,Vn(w*.3,w*.3,.05,18),t.black),qt(ut,Vn(w*.1,w*.1,.07,10),t.steel),ut},y=c(s,0,0,0,"HEAD"),x=l(y),p=np(py,tp,my,2.4,!0),v=Math.tan(je(mh)),M=G=>as.y+v*(G-as.x),_=G=>p.angAt(G,M(G)),E=(G,W)=>p.P(G,p.at(G,_(G),W)),S=(G,W)=>p.N(G,p.at(G,_(G),W)),g=ip(G=>_(G)>.05&&tp(G)>.01,as.x,1.6),T=-.02;f(y,E,S,[[T,-1],[g,-1],[g,1],[T,1]],.016,t.lining,{off:-.1,rv:0,res:.04});{let G=h();for(let W=0;W<560;W++){let Y=T+.02+e()*(g-T-.24),k=(e()*2-1)*.96,b=E(Y,k),w=S(Y,k);G.drop(b.addScaledVector(w,-.1),w,1+e()*1)}G.into(y)}let I=[],C=(G,W,Y={})=>{let k=f(G,E,S,W,Y.t??.05,Y.mat??t.shell,{res:.026,...Y});return I.push(k),k},F=(G,W)=>(Y,k)=>{let b=G(Y),w=W(Y);return[b[0]+(w[0]-b[0])*k,b[1]+(w[1]-b[1])*k]},P=(G,W,Y,k,b=.009,w=.014)=>{let z=k.map(([H,X])=>W(H,X).addScaledVector(Y(H,X),-w));qt(G,Kn(z,b,Math.max(24,z.length*5),6),t.glow)},N=g,$=.5,Z=.6,et=(G,W)=>Y=>{let k=je(215-165*Y);return[$+G*Math.cos(k),Z+W*Math.sin(k)]};C(y,[[0,-.075],[.42,-.075],[.42,.075],[0,.075]],{t:.07,off:.03,bulge:.02}),C(y,[[.47,-.07],[N-.1,-.085],[N-.1,.085],[.47,.07]],{t:.07,off:.03,bulge:.02});for(let G of x){C(G,F(Y=>[0+.4*Y,.115],Y=>[0+.34*Y,.29-.05*Math.sin(Math.PI*Y)]),{bulge:.03}),C(G,F(Y=>[.62+(N-.1-.62)*Y,.12],Y=>[.7+(N-.1-.7)*Y,.4-.04*Y]),{bulge:.025}),C(G,F(et(.24,.17),et(.42,.28)),{t:.07,off:.02,bulge:.04,rv:6}),P(G,E,S,[...Array(17).keys()].map(Y=>et(.225,.158)(Y/16))),C(G,F(Y=>[.8-.06*Math.sin(Math.PI*Y)+.04*Y,.45+.43*Y],Y=>[N-.03,.45+.43*Y]),{t:.06,bulge:.035,rv:6}),C(G,[[.6,.44],[.72,.45],[.74,.5],[.62,.5]],{t:.04,rv:0,bulge:.01}),C(G,[[.78,.86],[N-.05,.87],[N-.05,.91],[.8,.905]],{t:.04,rv:0,bulge:.008}),C(G,[[-.02,.94],[.1,.93],[.1,.99],[-.02,.99]],{t:.05,rv:0,bulge:.01}),C(G,F(Y=>[.42+.3*Y,.915],Y=>[.42+.3*Y,.975]),{t:.06,rv:4,bulge:.012}),C(G,F(Y=>[.76+(N-.03-.76)*Y,.93],Y=>[.76+(N-.03-.76)*Y,.975]),{t:.06,rv:4,bulge:.012}),C(G,F(Y=>[.13+.25*Y,.86+.03*Y],Y=>[.11+.27*Y,1]),{t:.08,off:.03,rv:4,bulge:.02}),m(G,E,S,.12,.8,.085,13,t.graphite),m(G,E,S,.04,.24,.06,10,t.gunmetal,.05),C(G,[[.4,.975],[N,.975],[N,1],[.4,1]],{t:.1,mat:t.black,rv:0});{let Y=[];for(let k=.42;k<=N-.005;k+=.03){let b=E(k,.985);Y.push(b.addScaledVector(S(k,.985),-.06))}Y.push(E(N,0).addScaledVector(S(N,0),-.06)),qt(G,Kn(Y,.013,80,8),t.glow)}let W=(Y,k,b=.12)=>E(Y,k).addScaledVector(S(Y,k),-b);for(let Y of[.6,.78,.92]){let k=[];for(let b=.2;b<=N-.04;b+=.05)k.push(W(b,Y));qt(G,Kn(k,.017,60,8),t.graphite)}for(let Y of[.3,.48,.66,.84]){let k=[];for(let b=.3;b<=.99;b+=.06)k.push(W(Y,b,.125));qt(G,Kn(k,.016,30,8),t.graphite)}}C(y,[[N-.13,-.9],[N-.002,-.9],[N-.002,.9],[N-.13,.9]],{t:.06,off:.012,bulge:.02,rv:6});let L=c(y,0,0,0,"SPIKES");{let G=(W,Y,k,b,w)=>{let z=[],H=new ye(-1,0,0);for(let X=0;X<=1.0001;X+=.125)z.push(Y.clone().addScaledVector(k,b*X).addScaledVector(H,.18*b*X*X));qt(W,is(z,w,.004,20,10,1),t.shell)};for(let W of l(L)){let Y=g-.14,k=E(Y,.2).addScaledVector(S(Y,.2),.03);G(W,k,S(Y,.2).add(new ye(.5,.35,.05)).normalize(),.16,.045)}}let ct=new ve("#ffb070"),q=new ve("#ffffff"),ot=[],At=(G,W,Y,k,b,w,z,H,{nBig:X,nSmall:st,Lmax:ht,inset:ut,row:vt})=>{let ft=c(G,0,0,0,vt),Nt=[];for(let he=0;he<=120;he++){let se=k-.004-(k-.004-b)*he/120;Nt.push({x:se,p:W(se,.985)})}let ie=[0];for(let he=1;he<Nt.length;he++)ie.push(ie[he-1]+Nt[he].p.distanceTo(Nt[he-1].p));let ge=he=>{let se=he*ie[ie.length-1],me=1;for(;me<ie.length-1&&ie[me]<se;)me++;let Oe=(se-ie[me-1])/Math.max(1e-6,ie[me]-ie[me-1]);return Nt[me-1].x+(Nt[me].x-Nt[me-1].x)*Oe},xe=(he,se,me,Oe)=>{let R=ge(se),Q=.985*he,gt=W(R,Q),V=Y(R,Q),rt=z.clone().sub(gt),Ut=rt.addScaledVector(w,-rt.dot(w)).normalize(),Et=gt.clone().addScaledVector(V,-ut).addScaledVector(Ut,Oe),J=Math.min(me,H(Et)*.5);if(J<.05)return;let Ot=.022+.1*J,Bt=new ye().crossVectors(w,Ut).normalize(),ue=je(12+14*e()),Ie=je(48+40*e()),Me=(e()-.5)*.6,Te=12,Ge=[],ke=Et.clone().addScaledVector(w,-.035);for(let He=0;He<=Te;He++){Ge.push(ke.clone());let vn=ue-Ie*(He/Te),Gn=w.clone().multiplyScalar(Math.cos(vn)).addScaledVector(Ut,-Math.sin(vn)).addScaledVector(Bt,Me*(He/Te)).normalize();ke.addScaledVector(Gn,(J+.035)/Te)}let rn=36,Dn=14,be=is(Ge,Ot,.0035,rn,Dn,1.15),kn=[];for(let He=0;He<be.attributes.position.count;He++){let vn=Math.floor(He/(Dn+1))/rn,Gn=ct.clone().lerp(q,gh(vn/.12));kn.push(Gn.r,Gn.g,Gn.b)}be.setAttribute("color",new Ee(kn,3)),be.deleteAttribute("uv");let Qe=Ge.slice(10),Hn=is(Qe,(He=>.0035+(Ot-.0035)*Math.pow(1-He,1.15))(.83)*1.05,.0038,10,10,1),jn=Ge[0].clone();be.translate(-jn.x,-jn.y,-jn.z),Hn.translate(-jn.x,-jn.y,-jn.z);let Bi=c(ft,jn.x,jn.y,jn.z),As=qt(Bi,be,t.tooth);As.castShadow=!1,ot.push({o:Bi,home:jn.clone(),q0:Bi.quaternion.clone(),out:V.clone(),down:w.clone(),inward:Ut.clone(),along:se,side:he,row:vt,L:J,spin:(n()-.5)*2.4})};for(let he of[1,-1]){for(let se=0;se<X;se++){let me=(se+.5+(e()-.5)*.6)/X;xe(he,me*.97,ht*(.36+.64*Math.pow(1-me,.85))*(.76+.34*e()),0)}for(let se=0;se<st;se++){let me=(se+.5+(e()-.5)*.8)/st;xe(he,.04+me*.9,ht*(.2+.14*e()),.075)}}return ft},wt=(G,W)=>Math.hypot(G.x-W.x,G.y-W.y)*Math.tan(je(mh+o0));{let G=new ye(Math.sin(je(mh)),-Math.cos(je(mh)),0),W=new ye((g+as.x)/2,M((g+as.x)/2),0);At(y,E,S,g,as.x+.06,G,W,Y=>wt(Y,as),{nBig:9,nSmall:7,Lmax:.4,inset:.035,row:"up"})}let re=null,dt=[];for(let[G,W]of x.entries()){let Y=E($,Z),k=S($,Z).add(new ye(.28,.04,0)).normalize(),b=c(W,0,0,0,G===0?"OPTICS":"OPTICS_far"),w=c(b);w.position.copy(Y).addScaledVector(k,-.01),_s(w,k);let z=[],H=(st,ht,ut=0,vt=0,ft=0,Nt=0,ie=0,ge=0)=>{let xe=qt(w,st,ht,ut,vt,ft);return z.push({o:xe,home:xe.position.clone(),q0:xe.quaternion.clone(),off:Nt,spin:ie,s:ge}),xe};H(Tn(-.1,.02,.176,.205,.008),t.graphite,0,0,0,0,0,0),H(Tn(-.12,0,0,.18,.01),t.black,0,0,0,0,0,0),H(Tn(-.06,.025,.148,.178,.006),t.black,0,0,0,.12,.8,.3),H(Tn(-.03,.045,.128,.15,.005),t.gunmetal,0,0,0,.3,-1.2,.2),H(Tn(-.01,.06,.111,.13,.004),t.black,0,0,0,.48,1.6,.12),H(Tn(.045,.066,.096,.113,.003),t.bezel,0,0,0,.62,0,.08);for(let st=0;st<8;st++){let ht=st/8*Math.PI*2+.2;H(hn(.01,.01,.02,10),t.steel,.03,Math.cos(ht)*.163,Math.sin(ht)*.163,.12,.8,.3)}let X=H(new Ke(.1,48,24,0,Math.PI*2,0,1.15),t.lens,0,0,0,.75,0,0);if(X.rotation.z=-Math.PI/2,X.position.x=-.03,z[z.length-1].home.x=-.03,z[z.length-1].q0=X.quaternion.clone(),dt.push(b),G===0){a("lens",w,.1,0,0),a("eyeRing",w,.04,.17,0),a("barrel",w,.05,.14,0);let st=c(w);st.visible=!1;let ht=c(st);qt(ht,Tn(-.02,.02,.1,.15,.005),t.graphite);for(let ie=0;ie<6;ie++){let ge=ie/6*Math.PI*2;qt(ht,Ni(.034,.03,.026,.007),t.orange,0,Math.cos(ge)*.158,Math.sin(ge)*.158)}let ut=c(st);qt(ut,Tn(-.018,.018,.1,.165,.005),t.shell);let vt=c(st);for(let ie=0;ie<4;ie++)qt(vt,Tn(-.03+ie*.014,-.018+ie*.014,.09,.128-ie%2*.007,.003),ie%2?t.gunmetal:t.black);let ft=c(st,-.05,0,0),Nt=[];for(let ie=0;ie<10;ie++){let ge=ie/10*Math.PI*2,xe=c(ft,ie*.0014,Math.cos(ge)*.15,Math.sin(ge)*.15);qt(xe,Ni(.005,.14,.054,.003),ie%2?t.gunmetal:t.steel,0,-.064,0),qt(xe,hn(.01,.01,.01,10),t.orange),Nt.push({o:xe,a:ge})}a("iris",ft,0,.11,.07),a("lensRing",ht,0,.15,0),re={parts:z,extra:st,rings:[[ht,.4,2.2],[ut,.7,-1.8],[vt,.26,1.3]],iris:ft,blades:Nt}}}let Gt=[];for(let G of x){let W=c(G,0,0,0,"BROW");Gt.push(W);let Y=b=>[.04+.84*b,.27+.15*b+.03*Math.sin(Math.PI*b)],k=b=>[.08+.82*b,.36+.24*b-.02*Math.sin(Math.PI*b)];f(W,E,S,F(Y,k),.12,t.shell,{off:.08,rv:6,bulge:.05,res:.024}),P(W,E,S,[...Array(13).keys()].map(b=>{let[w,z]=k(.08+.84*b/12);return[w,z+.012]}),.009,0)}a("brow",Gt[0],...E(.5,.45).addScaledVector(S(.5,.45),.12).toArray());for(let G of x){let W=E(as.x-.02,.99),Y=c(G,W.x,W.y,W.z-.02);qt(Y,Vn(.1,.1,.12,32),t.black),qt(Y,Vn(.075,.075,.03,32),t.graphite,0,0,.06),qt(Y,Vn(.022,.022,.08,14),t.steel,0,0,.08);for(let k=0;k<5;k++){let b=k/5*Math.PI*2;qt(Y,Vn(.01,.01,.02,10),t.steel,Math.cos(b)*.055,Math.sin(b)*.055,.08)}}let Zt=c(s,as.x,as.y,as.z,"ABDOMEN");Zt.rotation.z=-je(o0);let oe=l(Zt),Kt=np(_y,ep,vy,2.4,!1),Ht=G=>Kt.angAt(G,0),St=(G,W)=>Kt.P(G,Kt.at(G,Ht(G),W)),at=(G,W)=>Kt.N(G,Kt.at(G,Ht(G),W)),Mt=ip(G=>Ht(G)>.05&&ep(G)>.21,.2,1.45),Ft=-.3;f(Zt,St,at,[[Ft,-1],[Mt,-1],[Mt,1],[Ft,1]],.016,t.lining,{off:-.1,rv:0,res:.04});{let G=h();for(let W=0;W<400;W++){let Y=Ft+.04+e()*(Mt-Ft-.24),k=(e()*2-1)*.96,b=at(Y,k);G.drop(St(Y,k).addScaledVector(b,-.1),b,1+e()*1)}G.into(Zt)}let mt=(G,W,Y={})=>{let k=f(G,St,at,W,Y.t??.05,Y.mat??t.shell,{res:.026,...Y});return I.push(k),k};mt(Zt,[[.18,-.085],[.6,-.085],[.6,.085],[.18,.085]],{t:.06,off:.015,bulge:.015}),mt(Zt,[[.65,-.09],[Mt-.06,-.12],[Mt-.06,.12],[.65,.09]],{t:.06,off:.015,bulge:.015});for(let G of oe){mt(G,F(k=>[-.08+.7*k,.13],k=>[-.04+.66*k,.6-.12*Math.sin(Math.PI*k*.8)]),{t:.07,bulge:.045,rv:6}),P(G,St,at,[...Array(13).keys()].map(k=>{let b=k/12;return[-.04+.66*b,.6-.12*Math.sin(Math.PI*b*.8)+.03]})),mt(G,F(k=>[.68+.05*Math.sin(Math.PI*k),.13+.68*k],k=>[Mt-.02,.13+.68*k]),{t:.07,bulge:.04,rv:4}),mt(G,F(k=>[-.3+.18*k,.12],k=>[-.28+.14*k,.7]),{bulge:.02,rv:0}),mt(G,[[-.06,.68],[.16,.66],[.16,.75],[-.06,.76]],{t:.04,rv:0,bulge:.01}),mt(G,[[.2,.64],[.36,.6],[.36,.72],[.2,.74]],{t:.04,rv:0,bulge:.01}),m(G,St,at,.5,.66,.07,11,t.graphite,.05),mt(G,F(k=>[-.12+.52*k,.82],k=>[-.12+.52*k,.955]),{t:.06,rv:4,bulge:.015}),mt(G,F(k=>[.45+(Mt-.03-.45)*k,.84],k=>[.45+(Mt-.03-.45)*k,.955]),{t:.06,rv:4,bulge:.015}),mt(G,[[-.1,.955],[Mt,.955],[Mt,1],[-.1,1]],{t:.1,mat:t.black,rv:0});{let w=St(.6,.56),z=at(.6,.56),H=c(G);H.position.copy(w).addScaledVector(z,.012);let X=St(.6+.01,.56).sub(St(.6-.01,.56)).normalize(),st=new ye().crossVectors(z,X).normalize();H.quaternion.setFromRotationMatrix(new fe().makeBasis(X,st,z)),qt(H,Ni(.36,.07,.03,.02),t.black),qt(H,Ni(.3,.026,.03,.012),t.glow,0,0,.012)}let W=(k,b,w=.12)=>St(k,b).addScaledVector(at(k,b),-w);for(let k of[.6,.8,.93]){let b=[];for(let w=-.1;w<=Mt-.05;w+=.05)b.push(W(w,k));qt(G,Kn(b,.017,60,8),t.graphite)}for(let k of[.05,.25,.45,.65,.85]){let b=[];for(let w=.2;w<=.99;w+=.06)b.push(W(k,w,.125));qt(G,Kn(b,.016,30,8),t.graphite)}let Y=[];for(let k=-.05;k<=Mt-.005;k+=.03)Y.push(St(k,.985).addScaledVector(at(k,.985),-.06));Y.push(St(Mt,0).addScaledVector(at(Mt,0),-.06)),qt(G,Kn(Y,.013,80,8),t.glow)}mt(Zt,[[Mt-.12,-.94],[Mt-.002,-.94],[Mt-.002,.94],[Mt-.12,.94]],{t:.06,off:.012,bulge:.02,rv:6});{let G=c(Zt),W=[];for(let k=0;k<=12;k++){let b=k/12;W.push(new ye(.8-1*b,-.3+.1*Math.sin(b*2.6)-.06*b,0))}let Y=new cn(W);qt(G,Kn(W,.04,80,10),t.black);for(let k=0;k<18;k++){let b=.02+k/17*.96,w=c(G);w.position.copy(Y.getPointAt(b)),_s(w,Y.getTangentAt(b)),qt(w,Tn(-.024,.024,.045,.092-.024*b,.008),k%2?t.steel:t.gunmetal);for(let z of[-1,1])qt(w,Ni(.026,.02,.08,.006),t.graphite,0,0,z*.09)}}{let G=new ye(0,1,0),W=new ye((Mt+.06)/2,0,0);At(Zt,St,at,Mt,.06,G,W,Y=>wt(Y,new ye),{nBig:9,nSmall:7,Lmax:.44,inset:.035,row:"lo"})}let Rt=null;{let G=c(s,.08,-.14,0,"THROAT");Rt=G,qt(G,new Ke(.5,40,28).scale(.85,.95,1),t.lining);{let k=[];for(let w=0;w<10;w++){let z=w/9,H=.36-.17*z,X=.56-.62*z;qt(G,new ni(H,.03-.008*z,10,48).rotateY(Math.PI/2),w%2?t.gunmetal:t.graphite,X,.04,0).scale.set(1,.95,1.05);let ht=14;for(let ut=0;ut<ht;ut++){let vt=ut/ht*Math.PI*2+w*.21;k.push(Ni(.034,.04,.05*H*3.2,.006).rotateX(vt).translate(X-.02,.04+Math.cos(vt)*(H+.03)*.95,Math.sin(vt)*(H+.03)*1.05))}w%2===0&&qt(G,new ni(H-.04,.012,6,48).rotateY(Math.PI/2),t.glow,X-.03,.04,0).scale.set(1,.95,1.05)}qt(G,yi(k),t.black);let b=t.lining.clone();b.side=ze,qt(G,new Ze(.2,.37,.66,32,1,!0).rotateZ(Math.PI/2),b,.25,.04,0)}for(let[Y,k]of[[.28,.26],[-.26,.28],[.3,-.24],[-.28,-.26]]){let b=[];for(let H=0;H<=8;H++){let X=H/8;b.push(new ye(.42-.6*X,Y*(1-.25*X),k*(1-.2*X)))}qt(G,Kn(b,.03,40,8),t.black);let w=new cn(b),z=[];for(let H=0;H<16;H++){let X=H/15,st=w.getPointAt(X),ht=w.getTangentAt(X);z.push(new ni(.034,.008,6,14).rotateY(Math.PI/2).applyMatrix4(new fe().compose(st,new ln().setFromUnitVectors(new ye(1,0,0),ht),new ye(1,1,1))))}qt(G,yi(z),t.gunmetal)}for(let Y of l(G)){for(let[b,w,z,H,X,st]of[[.02,-.16,.13,16,t.graphite,.44],[-.13,-.3,.08,11,t.gunmetal,.4],[.12,-.32,.06,9,t.steel,.38]])qt(Y,Or(H,z,z*.85,.04,z*.2,z>.1?5:0),X,b,w,st),qt(Y,Vn(z*.3,z*.3,.06,18),t.black,b,w,st);let k=t0(.04,.009,7,.2,200);qt(Y,k,t.coil,-.18,-.12,.38),qt(Y,hn(.026,.026,.22,14),t.black,-.08,-.12,.38)}let W=new Pr("#ff7a2a",1.6,.9,2);W.position.set(.3,.04,0),G.add(W)}let Tt=c(s,0,Ka,0,"THORAX");Tt.scale.z=ko;let Vt=l(Tt),Dt=.04,ae=-1.42;qt(Tt,Qu(ae-.02,Dt,G=>fn(ae-.02+G*(Dt-ae+.02))*.52,{},40),t.black),qt(Tt,hn(.07,.07,2.2,24),t.graphite,-.6,0,0);for(let G of[-1.2,-.9,-.6,-.3,0])qt(Tt,Tn(G-.03,G+.03,.06,.12,.01),t.gunmetal);let pe=null;{let G=h();for(let W=0;W<540;W++){let Y=ae+.04+e()*(Dt-ae-.06),k=e()*Math.PI*2,b=fn(Y),w=b*.5+Math.pow(e(),1.1)*b*.2;G.drop(new ye(Y,Math.cos(k)*w,Math.sin(k)*w),new ye(0,Math.cos(k),Math.sin(k)),1.4+e()*1.6)}pe=c(Tt),G.into(pe)}let Se=[],we=[],De=(G,W,Y)=>Math.sqrt(Math.max(0,fn(G)**2-W*W))*Y;for(let[G,W]of Vt.entries()){[[-.42,.05,.34,38,.8,t.graphite,.7],[-.86,-.14,.28,32,.74,t.gunmetal,-.85],[-1.24,.08,.13,16,.72,t.graphite,1.2],[-.08,-.26,.16,18,.62,t.gunmetal,-1.4],[-1.12,.14,.12,14,.62,t.graphite,2],[-.5,-.5,.11,13,.6,t.gunmetal,-1.8],[-.16,.36,.1,12,.6,t.gunmetal,2.2],[-1.2,-.16,.08,10,.6,t.gunmetal,2.4]].forEach(([w,z,H,X,st,ht,ut],vt)=>{let ft=De(w,z,st),Nt=c(W,w,z,ft),ie=c(Nt);if(qt(ie,Or(X,H,H*.86,.045,H*.2,H>.12?6:4),ht),qt(ie,Vn(H*.32,H*.32,.06,24),t.black),qt(ie,Vn(H*.12,H*.12,.09,12),t.steel),H>.12)for(let ge=0;ge<6;ge++){let xe=ge/6*Math.PI*2+.3;qt(ie,Vn(.012,.012,.06,8),t.steel,Math.cos(xe)*H*.52,Math.sin(xe)*H*.52,0)}qt(Nt,Vn(.022,.022,ft,10),t.gunmetal,0,0,-ft/2),Se.push({o:Nt,wheel:ie,home:Nt.position.clone(),side:G,rate:ut,out:.25+.4*(1-st)+.2*H,s:vt*.04}),G===0&&vt===0&&a("gear",Nt,0,H*.7,.03)}),[[[-.5,.5],[1,.06,0],.24,.045,.7],[[-.93,.16],[.3,1,0],.32,.05,.6]].forEach(([[w,z],H,X,st,ht],ut)=>{let vt=De(w,z,ht),ft=c(W,w,z,vt),Nt=c(ft);_s(Nt,new ye(...H)),qt(Nt,hn(st*.62,st*.62,X,18),t.black,0,0,0);let ie=t0(st*.82,st*.16,Math.round(X/(st*.38)),X*.86,360);ie.translate(-X*.43,0,0),qt(Nt,ie,t.coil);for(let ge of[-1,1])qt(Nt,Tn(ge*X*.47-.022,ge*X*.47+.022,st*.5,st*1.15,.006),t.gunmetal);we.push({o:ft,home:ft.position.clone(),side:G,s:.2+ut*.05}),G===0&&ut===0&&a("coil",ft,.1,st,0)});let k=(w,z,H)=>{let X=new ye(...w),ht=new ye(...z).clone().sub(X),ut=ht.length(),vt=c(W);vt.position.copy(X),_s(vt,ht),qt(vt,hn(H,H,ut*.55,18),t.black,ut*.3,0,0),qt(vt,hn(H*1.15,H*1.15,.03,18),t.gunmetal,ut*.55,0,0),qt(vt,hn(H*.42,H*.42,ut*.5,12),t.steel,ut*.72,0,0);for(let ft of[0,ut])qt(vt,new Ke(H*1.5,16,12),t.black,ft,0,0),qt(vt,new ni(H*1.5,H*.32,8,24),t.gunmetal,ft,0,0)};k([-1.3,.05,De(-1.3,.05,.7)],[-.98,-.3,De(-.98,-.3,.8)],.032),k([-.36,.6,De(-.36,.6,.6)],[-.04,.34,De(-.04,.34,.75)],.03),k([-.82,-.52,De(-.82,-.52,.6)],[-.5,-.66,De(-.5,-.66,.5)],.028);let b=(w,z,H,X)=>{let st=w.map(([ht,ut,vt])=>new ye(ht,ut,De(ht,ut,vt)));if(qt(W,Kn(st,z,64,8),X),H){let ht=new cn(st),ut=[],vt=Math.round(ht.getLength()/.035);for(let ft=0;ft<=vt;ft++){let Nt=ft/vt;ut.push(new ni(z*1.12,z*.28,6,14).rotateY(Math.PI/2).applyMatrix4(new fe().compose(ht.getPointAt(Nt),new ln().setFromUnitVectors(new ye(1,0,0),ht.getTangentAt(Nt)),new ye(1,1,1))))}qt(W,yi(ut),t.gunmetal)}};b([[0,.62,.7],[-.2,.68,.74],[-.5,.62,.78],[-.9,.5,.78],[-1.25,.24,.72]],.026,!0,t.black),b([[0,-.6,.7],[-.25,-.7,.66],[-.6,-.68,.66],[-1.05,-.48,.7],[-1.32,-.22,.7]],.024,!0,t.black)}let O=[];for(let[G,W]of Vt.entries()){let Y=[],k=[];for(let X=0;X<=40;X++){let st=Dt-(Dt-ae)*X/40;Y.push([st,fn(st)+.005]),k.push([st,fn(st)-.01])}let b=[...Y,...k.reverse()],w=c(W,0,0,0,G===0?"FLANK_GLASS":""),z=qt(w,xr(b,{a0:je(7),a1:je(173),segs:64}),t.flank);z.castShadow=!1,z.renderOrder=1;let H=(X,st,ht,ut,vt,ft)=>{let Nt=[];for(let ge=0;ge<=24;ge++)Nt.push([ut+(vt-ut)*ge/24,fn(ut+(vt-ut)*ge/24)+X]);for(let ge=24;ge>=0;ge--)Nt.push([ut+(vt-ut)*ge/24,fn(ut+(vt-ut)*ge/24)+X-.008]);let ie=qt(w,xr(Nt,{a0:je(st),a1:je(ht),segs:8,smooth:0}),ft);ie.castShadow=!1,ie.renderOrder=2};H(.016,50,57,-1.06,-.1,t.glint),H(.013,42,66,-1.12,-.06,t.glintSoft),H(.016,140,146,-1,-.14,t.glintSoft),O.push({o:w,side:G}),G===0&&a("flank",w,-.55,.25,fn(-.55)*.95)}let Wt=[],zt=(G,W,Y,k,b,w,z,H,X)=>{let st=(vt,ft)=>{let Nt=je(k+(b-k)*ft),ie=W+Y*(vt-.5)-H*Math.sin(Nt),ge=fn(ie)+w;return new ye(ie,Math.cos(Nt)*ge,Math.sin(Nt)*ge)},ht=vt=>new ye(0,vt.y,vt.z).normalize(),ut=new Ae;if(G.add(ut),qt(ut,rh(st,[0,1],[0,1],z,6,Math.max(8,Math.ceil(Math.abs(b-k)/3)),ht),t.shell),X){let vt=[],ft=[];for(let Nt=0;Nt<X;Nt++){let ie=st(.5,(Nt+.5)/X),ge=ht(ie),xe=new fe().compose(ie,new ln().setFromUnitVectors(new ye(1,0,0),ge),new ye(1,1,1));vt.push(u.clone().applyMatrix4(xe)),ft.push(d.clone().applyMatrix4(xe))}qt(ut,yi(vt),t.gunmetal),qt(ut,yi(ft),t.black)}return ut};for(let[G,W]of Vt.entries()){for(let[Y,k,b,w]of[[-.02,.12,.09,[[9,56],[66,116],[126,171]]],[-.22,.07,.1,[[9,46],[134,171]]]])for(let[z,H]of w){let X=zt(W,Y,k,z,H,.04,.06,b,3);Wt.push({o:X,side:G,gill:!0,x:Y,a:je(z),k:Wt.filter(st=>st.side===G).length})}for(let[Y,k]of[-.64,-1,-1.3].entries()){let b=c(W,k,Math.cos(je(8))*fn(k),Math.sin(je(8))*fn(k));zt(b,k,.1-Y*.012,8,172,.03,.06,.12-.02*Y,7).position.set(-b.position.x,-b.position.y,-b.position.z),Wt.push({o:b,home:b.position.clone(),side:G,gill:!1,x:k,k:Y}),G===0&&Y===1&&a("rib",b,0,-fn(k)*.7,fn(k)*.75)}}{let G=(Y,k,b,w,z)=>{for(let[H,X]of b)qt(Tt,rh((ht,ut)=>{let vt=X+(H-X)*ht,ft=je(Y+(k-Y)*ut),Nt=fn(vt)+w;return new ye(vt,Math.cos(ft)*Nt,Math.sin(ft)*Nt)},[0,1],[0,1],z,10,6,ht=>new ye(0,ht.y,ht.z).normalize()),t.shell)},W=[[.04,-.3],[-.34,-.66],[-.7,-1.02],[-1.06,-1.4]];qt(Tt,xr([[Dt,fn(Dt)-.06],[ae,fn(ae)-.06],[ae,fn(ae)+.01],[Dt,fn(Dt)+.01]],{a0:je(-9),a1:je(9),segs:8}),t.black),qt(Tt,xr([[Dt,fn(Dt)-.06],[ae,fn(ae)-.06],[ae,fn(ae)+.01],[Dt,fn(Dt)+.01]],{a0:je(171),a1:je(189),segs:8}),t.black),G(-8.5,8.5,W,.045,.05),G(171.5,188.5,W,.045,.05)}a("core",Tt,-.6,0,.4);let $t=c(s,ae+.02,Ka,0,"LEG");$t.scale.z=.86;let Ct=[];{let G=[{L:.28,r0:.3,r1:.215},{L:.15,r0:.215,r1:.205},{L:.15,r0:.205,r1:.195},{L:.15,r0:.195,r1:.185}],W=$t,Y=0;G.forEach((k,b)=>{let w=c(W,b===0?0:-G[b-1].L,0,0);if(qt(w,Qu(-k.L-.01,0,H=>(k.r1+(k.r0-k.r1)*H)*.8,{},12),t.black),b===0){qt(w,xr([[0,k.r0-.03],[-k.L,k.r1-.03],[-k.L,k.r1+.004],[0,k.r0+.004]],{segs:48}),t.graphite);let H=h();for(let X=0;X<90;X++){let st=-.02-e()*(k.L-.04),ht=e()*Math.PI*2,ut=k.r1+(k.r0-k.r1)*(1+st/k.L);H.drop(new ye(st,Math.cos(ht)*ut*.95,Math.sin(ht)*ut*.95),new ye(.3,Math.cos(ht),Math.sin(ht)).normalize(),1.2+e()*.8)}H.into(w);for(let[X,st]of[[-.04,.045],[-.17,.04]]){let ht=k.r1+(k.r0-k.r1)*(1+X/k.L);qt(w,Tn(X-st/2,X+st/2,ht-.02,ht+.03,.01),t.shell)}}else{qt(w,Tn(-k.L*.78,-.012,k.r0-.03,k.r0+.035,.014),t.shell);for(let H=0;H<6;H++){let X=H/6*Math.PI*2+.3,st=qt(w,hn(.014,.014,.02,10),t.gunmetal,-k.L*.4,Math.cos(X)*(k.r0+.036),Math.sin(X)*(k.r0+.036));st.rotation.x=X,_s(st,new ye(0,Math.cos(X),Math.sin(X)))}}qt(w,Tn(-k.L,-k.L*.8,k.r1-.045,k.r1+.012,.008),t.black),qt(w,Tn(-k.L*.92,-k.L*.86,k.r1+.008,k.r1+.02,.003),t.glow);let z=null;if(b>0){z=c(w,0,0,0),z.visible=!1;let H=c(z);qt(H,wf(12,k.r0*1.05,k.r0*.9,.026,k.r0*.3,4),b%2?t.orange:t.gunmetal),qt(z,hn(k.r0*.5,k.r0*.5,.1,18),t.black),qt(z,hn(k.r0*.2,k.r0*.2,.16,10),t.steel),z.userData.gear=H}Ct.push({g:w,p0:w.position.clone(),q0:w.quaternion.clone(),k:b,L:k.L,r0:k.r0,servo:z}),b===1&&a("stalk",w,-k.L*.4,k.r0+.05,0),b===2&&a("joint",w,-k.L*.9,k.r1+.03,0),W=w,Y-=k.L})}let le=Ct[Ct.length-1],Yt=c(le.g,-le.L,0,0,"TAIL"),ce=(G,W,Y,k)=>{let b=[],w=[],z=[],H=new ve("#ff7a2a");for(let st=0;st<=W;st++)for(let ht=0;ht<=Y;ht++){let ut=k+(1-k)*st/W,vt=G(ut,ht/Y);b.push(vt.x,vt.y,vt.z);let ft=Math.pow(gh((ut-k)/(1-k)),1.1)*.82;w.push(H.r,H.g,H.b,ft)}for(let st=0;st<W;st++)for(let ht=0;ht<Y;ht++){let ut=st*(Y+1)+ht;z.push(ut,ut+Y+1,ut+1,ut+1,ut+Y+1,ut+Y+2)}let X=new Ve;return X.setAttribute("position",new Ee(b,3)),X.setAttribute("color",new Ee(w,4)),X.setIndex(z),X.computeVertexNormals(),X},D=({angs:G,lens:W,bow:Y=.03,cup:k=.05,scal:b=.13,rod:w=.012,start:z=.1,billow:H=.025,band:X=.7,tips:st=[],sleeves:ht=[],hubR:ut=.07})=>{let vt=new Ae,ft=G.length,Nt=G.map(Et=>new ye(Math.cos(je(Et)),Math.sin(je(Et)),0)),ie=Nt.map(Et=>new ye(-Et.y,Et.x,0)),ge=(Et,J)=>new ye().addScaledVector(Nt[Et],J*W[Et]).addScaledVector(ie[Et],Y*W[Et]*Math.sin(Math.PI*J)).add(new ye(0,0,k*W[Et]*J*J)),xe=Et=>1-b*Math.pow(Math.sin(Math.PI*Et),.7),he=(Et,J,Ot)=>{let Bt=J*xe(Ot),ue=ge(Et,Bt).lerp(ge(Et+1,Bt),Ot);return ue.z+=H*Math.sin(Math.PI*Ot)*Bt*(W[Et]+W[Et+1]),ue},se=[],me=[],Oe=[],R=[];for(let Et=0;Et<ft-1;Et++){let Bt=[],ue=[];for(let Te=0;Te<=26;Te++)for(let Ge=0;Ge<=8;Ge++){let ke=he(Et,z+(1-z)*Te/26,Ge/8);Bt.push(ke.x,ke.y,ke.z)}for(let Te=0;Te<26;Te++)for(let Ge=0;Ge<8;Ge++){let ke=Te*9+Ge;ue.push(ke,ke+8+1,ke+1,ke+1,ke+8+1,ke+8+2)}let Ie=new Ve;Ie.setAttribute("position",new Ee(Bt,3)),Ie.setIndex(ue),Ie.computeVertexNormals(),se.push(Ie),me.push(ce((Te,Ge)=>he(Et,Te,Ge),10,8,X));for(let Te of[.34,.58,.8]){let Ge=[];for(let ke=0;ke<=6;ke++)Ge.push(he(Et,Te+(e()-.5)*.02,ke/6));Oe.push(Kn(Ge,.0022,12,4)),R.push(he(Et,Te,0),he(Et,Te,1))}let Me=[];for(let Te=.32;Te<=1.0001;Te+=.06)Me.push(he(Et,Te,.5+.04*Math.sin(Te*9+Et)));Oe.push(Kn(Me,.0024,24,4))}let Q=qt(vt,yi(se),t.fin);Q.renderOrder=2,Q.castShadow=!1,r.push(Q);let gt=qt(vt,_t(me),t.finEdge);gt.renderOrder=3,gt.castShadow=!1,r.push(gt);let V=qt(vt,yi(Oe),t.finVein);V.castShadow=!1,V.renderOrder=4,Ef(vt,new Ke(.006,8,6),t.veinCore,R.map(Et=>new fe().makeTranslation(Et.x,Et.y,Et.z))).castShadow=!1;let rt=[];for(let Et=0;Et<ft-1;Et++)for(let J=Et>0?1:0;J<=12;J++)rt.push(he(Et,1,J/12));let Ut=new cn(rt,!1,"centripetal");qt(vt,new mn(Ut,rt.length*4,.0065,6,!1),t.orange);for(let Et=0;Et<ft;Et++){let J=[];for(let Bt=0;Bt<=1.0001;Bt+=.125)J.push(ge(Et,Bt));qt(vt,is(J,w,w*.45,32,8,1),t.gunmetal);for(let Bt of[.3,.55,.78]){let ue=qt(vt,Ni(.026,.015,.015,.005),t.black);ue.position.copy(ge(Et,Bt)),_s(ue,ge(Et,Bt+.01).sub(ge(Et,Bt)))}let Ot=[];for(let Bt=.9;Bt<=1.0001;Bt+=.025)Ot.push(ge(Et,Bt));if(Ot.push(ge(Et,1).addScaledVector(Nt[Et],.05*W[Et]*.2+.03)),qt(vt,is(Ot,w*1.1,.003,12,8,1),t.orange),ht.includes(Et)){let Bt=[];for(let ue=.04;ue<=.34;ue+=.04)Bt.push(ge(Et,ue));qt(vt,is(Bt,w*2.8,w*2.1,16,12,1),t.shell)}if(st.includes(Et)){let Bt=[];for(let ue=.8;ue<=1.0001;ue+=.04)Bt.push(ge(Et,ue));qt(vt,is(Bt,w*1.6,w*.8,12,10,1),t.orange)}}return qt(vt,new Ke(ut,24,16),t.black),qt(vt,new ni(ut*1.02,ut*.2,8,32),t.gunmetal),vt},A=({xs:G,ys:W,hs:Y,rake0:k,rakeAdd:b,bend:w,scal:z=.16,band:H=.68})=>{let X=new Ae,st=G.length,ht=G.map((me,Oe)=>{let R=Y[Oe],Q=[],gt=me,V=W[Oe],rt=30;Q.push(new ye(gt,V,0));for(let Ut=1;Ut<=rt;Ut++){let Et=Ut/rt,J=je(k+b*Oe)+w*Math.pow(Et,1.5);gt-=Math.sin(J)*(R/rt),V+=Math.cos(J)*(R/rt),Q.push(new ye(gt,V,0))}return Ut=>{let Et=ja(Ut,0,1)*rt,J=Math.min(rt-1,Math.floor(Et));return Q[J].clone().lerp(Q[J+1],Et-J)}}),ut=me=>1-z*Math.pow(Math.sin(Math.PI*me),.75),vt=(me,Oe,R)=>{let Q=Oe*ut(R),gt=ht[me](Q).lerp(ht[me+1](Q),R);return gt.z+=.02*Math.sin(Math.PI*R)*Q,gt},ft=[],Nt=[],ie=[];for(let me=0;me<st-1;me++){let Q=[],gt=[];for(let Ut=0;Ut<=24;Ut++)for(let Et=0;Et<=8;Et++){let J=vt(me,.02+.98*Ut/24,Et/8);Q.push(J.x,J.y,J.z)}for(let Ut=0;Ut<24;Ut++)for(let Et=0;Et<8;Et++){let J=Ut*9+Et;gt.push(J,J+8+1,J+1,J+1,J+8+1,J+8+2)}let V=new Ve;V.setAttribute("position",new Ee(Q,3)),V.setIndex(gt),V.computeVertexNormals(),ft.push(V),Nt.push(ce((Ut,Et)=>vt(me,Ut,Et),10,8,H));for(let Ut of[.3,.52,.74]){let Et=[];for(let J=0;J<=5;J++)Et.push(vt(me,Ut+(e()-.5)*.02,J/5));ie.push(Kn(Et,.0024,10,4))}let rt=[];for(let Ut=.1;Ut<=1.0001;Ut+=.08)rt.push(vt(me,Ut,.5));ie.push(Kn(rt,.0026,20,4))}let ge=qt(X,yi(ft),t.fin);ge.renderOrder=2,ge.castShadow=!1,r.push(ge);let xe=qt(X,_t(Nt),t.finEdge);xe.renderOrder=3,xe.castShadow=!1,r.push(xe);let he=qt(X,yi(ie),t.finVein);he.castShadow=!1,he.renderOrder=4;let se=[];for(let me=0;me<st-1;me++)for(let Oe=me>0?1:0;Oe<=12;Oe++)se.push(vt(me,1,Oe/12));qt(X,new mn(new cn(se,!1,"centripetal"),se.length*4,.007,6,!1),t.orange);for(let me=0;me<st;me++){let Oe=[];for(let V=0;V<=1.0001;V+=.05)Oe.push(ht[me](V));qt(X,is(Oe,.034,.011,40,10,1),t.gunmetal);let R=[];for(let V=.86;V<=1.0001;V+=.035)R.push(ht[me](V));let Q=ht[me](1).sub(ht[me](.97)).normalize();R.push(ht[me](1).addScaledVector(Q,.06)),qt(X,is(R,.016,.003,14,8,1),t.orange);for(let V of[.28,.5,.7]){let rt=qt(X,Tn(-.012,.012,.02,.04,.004),t.gunmetal);rt.position.copy(ht[me](V)),_s(rt,ht[me](V+.01).sub(ht[me](V)))}let gt=[];for(let V=0;V<=(me===0?.72:.3);V+=.02)gt.push(ht[me](V));qt(X,is(gt,me===0?.058:.046,me===0?.028:.036,24,12,1),t.shell),qt(X,hn(.05,.05,.05,16).rotateZ(Math.PI/2),t.gunmetal,ht[me](0).x,ht[me](0).y-.01,0)}return X};function _t(G){let W=[],Y=[],k=[];for(let w of G){let z=w.toNonIndexed();W.push(...z.attributes.position.array),Y.push(...z.attributes.color.array),k.push(...z.attributes.normal.array)}let b=new Ve;return b.setAttribute("position",new Ee(W,3)),b.setAttribute("normal",new Ee(k,3)),b.setAttribute("color",new Ee(Y,4)),b}let kt=null;{qt(Yt,Tn(-.02,.1,.17,.27,.02),t.shell),qt(Yt,Tn(.1,.13,.15,.24,.01),t.black);for(let Y=0;Y<6;Y++){let k=Y/6*Math.PI*2,b=qt(Yt,hn(.015,.015,.02,10),t.gunmetal,.04,Math.cos(k)*.272,Math.sin(k)*.272);_s(b,new ye(0,Math.cos(k),Math.sin(k)))}let G=[],W=[];for(let Y=0;Y<11;Y++){let k=-62+124*Y/10;G.push(180+k),W.push(.46+.98*Math.pow(Math.abs(k)/62,1.5))}kt=c(Yt,-.03,0,0),kt.add(D({angs:G,lens:W,bow:.025,cup:.02,scal:.05,rod:.022,sleeves:[0,1,9,10],hubR:.11,band:.6})),a("tail",kt,-.95,.3,0),a("tailHub",Yt,.05,.27,0)}let Pt=c(s,0,0,0,"DORSAL");{let G=[.04,-.18,-.4,-.62,-.84,-1.04,-1.22],W=A({xs:G,ys:G.map(Y=>(Y>0?Math.max(Ka+fn(Y),a0(Y)):Ka+fn(Y))+.02),hs:[.52,.62,.66,.64,.58,.48,.36],rake0:40,rakeAdd:3,bend:je(20),scal:.2});Pt.add(W),a("spine",W,-.5,1.5,0)}let Qt=[];for(let[G,W]of l(s).entries()){let k=c(W,-.05,-.4,.48,G===0?"WING":"WING_far");qt(k,Tn(-.05,.05,.1,.17,.015).rotateY(-Math.PI/2),t.shell),qt(k,Vn(.095,.095,.16,28),t.gunmetal,0,0,.06),qt(k,Vn(.105,.105,.025,28),t.black,0,0,.13),qt(k,new ar(.07,.12,24).rotateX(Math.PI/2),t.steel,0,0,.2),qt(k,Vn(.11,.11,.014,28),t.gunmetal,0,0,0);for(let X=0;X<6;X++){let st=X/6*Math.PI*2;qt(k,Vn(.012,.012,.02,8),t.steel,Math.cos(st)*.075,Math.sin(st)*.075,.145)}let b=c(k,0,0,.1);b.rotation.set(je(-14),je(20),0);let w=[],z=[];for(let X=0;X<8;X++)w.push(186+48*X/7),z.push(1.02-.32*Math.pow(X/7,1.2));let H=D({angs:w,lens:z,bow:-.04,cup:.05,scal:.12,rod:.014,sleeves:[0],tips:[],hubR:.07,band:.64});b.add(H);{let X=je(w[5]),st=new ye(Math.cos(X)*z[5]*.42,Math.sin(X)*z[5]*.42,0),ht=c(b);ht.position.set(0,0,.02);let ut=st.length(),vt=c(ht);_s(vt,st),qt(vt,hn(.018,.018,ut,12),t.steel,ut/2,0,0),qt(vt,hn(.03,.03,ut*.4,14),t.black,ut*.3,0,0),qt(vt,new Ke(.032,14,10),t.gunmetal,ut,0,0)}Qt.push({hub:k,orient:b}),G===0&&(a("fin",H,-.75,-.25,0),a("finHub",k,0,0,.2))}let ee=[];for(let[G,W]of l(s).entries()){for(let[Y,k,b,w,z,H]of[[.08,-.62,.2,[214,232,250,264],[.36,.4,.36,.28],-20],[-.62,-.56,.15,[200,220,240,258],[.44,.48,.44,.34],-18]]){let X=c(W,Y,k,b);X.rotation.set(je(H),0,0),X.add(D({angs:w,lens:z,rod:.008,hubR:.04,scal:.16,band:.62})),qt(X,Vn(.05,.05,.05,18),t.gunmetal),ee.push(X)}if(G===0){let Y=c(W,-1.18,Ka-fn(-1.18)*.95,0);Y.add(D({angs:[200,220,240,258],lens:[.46,.52,.46,.34],rod:.009,hubR:.04,scal:.16,band:.62})),ee.push(Y)}}let Lt=c(s,0,0,0,"DEBRIS"),It=[];{let G=[[-.5,.15,0],[.55,.35,0],[.85,-.5,0],[-1.2,.15,0]],W=(Y,k,b)=>{let w=G[Math.floor(n()*G.length)],z=new ye(n()*2-1,n()*2-1,n()*2-1);z.x*=1.6,z.normalize();let H=new ye(w[0]+z.x*.25,w[1]+z.y*.25,w[2]+z.z*.25);Y.position.copy(H),Y.rotation.set(n()*6.28,n()*6.28,n()*6.28),Y.visible=!1,Lt.add(Y),It.push({obj:Y,home:H,q0:Y.quaternion.clone(),dir:z,dist:k+(b-k)*n(),axis:new ye(n()-.5,n()-.5,n()-.5).normalize(),ang:1+n()*2.5,s:n()*.18})};for(let Y=0;Y<46;Y++){let k=new Ae,b=.02+n()*.045;qt(k,new Ke(b,20,14),t.black),Y%6===0&&qt(k,new ni(b*1.02,b*.22,8,24),t.orange),W(k,1,2.5)}for(let Y=0;Y<14;Y++){let k=new Ae;qt(k,hn(.018,.018,.16,10),t.steel),qt(k,hn(.034,.034,.03,6),t.gunmetal,.08,0,0),W(k,.9,2.3)}for(let Y=0;Y<10;Y++){let k=new Ae;qt(k,Or(12,.07+n()*.04,.058,.024,.02),Y%3?t.graphite:t.orange),W(k,1,2.4)}for(let Y=0;Y<9;Y++){let k=new Ae,b=.1+n()*.1;qt(k,Ni(b,b*(.6+n()*.5),b*(.7+n()*.4),.018),t.orange),W(k,1.3,2.6)}}{let G=St(.8,.55);a("jaw",Zt,G.x,G.y,G.z);let W=ot.filter(k=>k.row==="lo"&&k.side>0).sort((k,b)=>Math.abs(k.along-.25)-Math.abs(b.along-.25))[0],Y=ot.filter(k=>k.row==="up"&&k.side>0).sort((k,b)=>Math.abs(k.along-.3)-Math.abs(b.along-.3))[0];a("fang",W.o,0,0,0),a("upfang",Y.o,0,0,0)}for(let[G,W]of[["bulb","tailHub"],["cage","tail"],["shield","rib"],["barrels","coil"],["eyeGlass","eyeRing"]])o[G]=o[W];let te={OPTICS:dt[0],WING:Qt[0].hub,LEG:$t,THORAX:Tt,ABDOMEN:Zt},de=new ln,K=new ln,U=new ye(1,0,0),B=new ye(0,1,0),j=new ye(0,0,1),nt=new ye,lt=new ye,pt=new Map;for(let G of[Zt,$t,Yt,kt,Rt,pe,Pt,L,...Gt,...dt,...Qt.map(W=>W.hub),...ee,...O.map(W=>W.o),...Wt.map(W=>W.o),...we.map(W=>W.o),...I])pt.set(G,{p:G.position.clone(),q:G.quaternion.clone(),s:G.scale.clone()});let it=G=>{let W=pt.get(G);return G.position.copy(W.p),G.quaternion.copy(W.q),G.scale.copy(W.s),G},Xt=I.map(G=>{let W=G.children[0].geometry;W.computeBoundingBox();let Y=W.boundingBox.getCenter(new ye),k=Zt.children.includes(G)||oe.some(b=>b.children.includes(G));return Y.sub(k?dy:uy).normalize()}),Jt=dt.map(G=>new ye(1,0,0).applyQuaternion(G.children[0].quaternion)),bt=({t:G=0,idle:W=1,gape:Y=o0,swim:k=0,eye:b=0,fin:w=0,finFlip:z=0,lure:H=0,cage:X=null,flare:st=0,rib:ht=0,drop:ut=0,teeth:vt=null,explode:ft=0,spinT:Nt=G,bend:ie=null,tailYaw:ge=0}={})=>{let xe=W,he=ja(ft,0,1),se=En(he,.35,1),me=Math.max(b,En(he,.05,.5)),Oe=Math.max(w,En(he,0,.45)),R=Math.max(H,En(he,.1,.55)),Q=Math.max(X??H,En(he,.15,.6)),gt=Math.max(st,.5*En(he,.2,.6)),V=Math.max(ht,En(he,0,.5)),rt=En(he,0,.5),Ut=Math.max(ut,En(he,.05,.5)),Et=Math.max(vt??ut,En(he,.1,.6));it(Zt),Zt.rotation.z=-je(Y+2.5*xe*Math.sin(G*1.9)+14*Ut+8*Ut*Math.sin(Nt*.9)),Zt.position.add(nt.set(.16*Ut+.5*se,-.32*Ut-.32*se,0));for(let J of ot){let Ot=.06+.3*J.along+(J.row==="up"?.05:0),Bt=En(Et,Ot,Ot+.55);if(J.o.position.copy(J.home),J.o.quaternion.copy(J.q0),Bt<=0)continue;let ue=.07*Bt*Math.sin(Nt*.95-J.along*7+(J.row==="up"?1.5:0)),Ie=(.26+.16*J.L)*Bt*(1+1.3*se)+ue;lt.crossVectors(J.down,J.out).normalize(),J.o.position.addScaledVector(J.out,Ie).addScaledVector(J.down,.07*Bt).addScaledVector(lt,.09*Bt*Math.cos(Nt*.95-J.along*7)*J.side),J.o.quaternion.setFromAxisAngle(lt,-.45*Bt+3*ue).multiply(de.setFromAxisAngle(J.down,J.spin*Bt+Bt*.5*Nt*Math.sign(J.spin)))}Rt&&(it(Rt).position.add(nt.set(.1*se,-.35*se,0)),Rt.children.forEach(J=>{J.isPointLight&&(J.intensity=1.4*(1+2*gt))}));for(let J of re.parts){let Ot=En(me,J.s,Math.min(1,J.s+.72));J.o.position.copy(J.home),J.o.quaternion.copy(J.q0),J.o.position.x+=J.off*Ot*(1+.5*se),J.spin&&J.o.quaternion.premultiply(de.setFromAxisAngle(U,J.spin*Ot*(1+.35*Nt)))}{let J=re;J.extra.visible=me>.002;let Ot=En(me,.14,.86);for(let[ue,Ie,Me]of J.rings)ue.position.x=Ie*Ot*(1+.5*se+.12*Math.sin(Nt*.9+Ie*9)),ue.rotation.x=Me*Ot*(1+.35*Nt);let Bt=En(me,.5,1);J.iris.rotation.x=.7*Bt;for(let ue of J.blades)ue.o.rotation.x=ue.a+je(12+70*Bt-16*Bt*(.5+.5*Math.sin(Nt*1.6)))}dt.forEach((J,Ot)=>it(J).position.addScaledVector(Jt[Ot],1*se)),Gt.forEach(J=>it(J).position.add(nt.set(.1*se,.75*se,0))),it(L).position.y+=.9*se,Qt.forEach((J,Ot)=>{J.orient.rotation.x=je(-14)+(.1*xe+.2*k)*Math.sin(G*2.2+Ot),J.orient.rotation.y=je(20)+(.06*xe+.12*k)*Math.sin(G*2.2+.8+Ot);let Bt=Ot===0?Oe:En(he,0,.45),ue=Ot===0?z:0;it(J.hub).position.add(nt.set(.8*Bt-.7*se+.45*Math.sin(Math.PI*2*ue),-.3*Bt-.3*se+.38*Math.sin(Math.PI*ue),1*Bt+.5*se)),J.hub.quaternion.setFromAxisAngle(U,Math.PI*2*ue+.5*Nt*se).multiply(de.setFromAxisAngle(j,.22*Bt+.18*Math.sin(Math.PI*ue)))}),it($t).position.x-=.35*se;for(let J of Ct){let Ot=En(R,J.k*.08,J.k*.08+.5),Bt=.16*Ot*(1+.6*se);J.g.position.copy(J.p0),J.g.position.x-=Bt;let ue=ie?ie[J.k]?.[0]??0:0,Ie=ie?ie[J.k]?.[1]??0:0,Me=Ot*.25*Math.sin(Nt*.55+J.k*1.3);J.g.quaternion.copy(J.q0).multiply(de.setFromAxisAngle(B,.05*xe*Math.sin(G*1.6-J.k*.5)+.12*k*Math.sin(G*3.1-J.k*.5)+Ie)).multiply(de.setFromAxisAngle(j,ue+.6*Me)),J.servo&&(J.servo.visible=Ot>.01,J.servo.position.x=Bt*.5,J.servo.scale.setScalar(Math.max(.001,Math.min(1,Ot*2))),J.servo.userData.gear.rotation.x=Nt*(J.k%2?2.2:-2.2))}it(Yt),Yt.rotation.y=ge+.12*xe*Math.sin(G*1.6-2)+.35*k*Math.sin(G*3.1-2),Yt.position.x-=.6*se,it(kt).scale.set(1,1+.25*Q,1),kt.rotation.x=.4*Q*Math.sin(Nt*.8),it(Pt).position.y+=.75*se,Pt.rotation.z=.03*xe*Math.sin(G*1.4)+.08*k*Math.sin(G*3.1)+.2*se,ee.forEach((J,Ot)=>{it(J).position.y-=.6*se,J.rotation.z=.1*xe*Math.sin(G*2.6+Ot)+.2*k*Math.sin(G*3.1+Ot)}),I.forEach((J,Ot)=>it(J).position.addScaledVector(Xt[Ot],.5*se));for(let J of O){let Ot=J.side===0?V:rt,Bt=En(Ot,0,.5);it(J.o).position.add(nt.set(.05*Bt,.35*Bt+.3*se,(.55*Bt+.6*se)/ko)),J.o.rotation.x=-.25*Bt}for(let J of Wt){let Ot=J.side===0?V:rt,Bt=En(Ot,.1+J.k*.04,.6+J.k*.04);it(J.o),J.gill?J.o.position.add(nt.set(.04*Bt,.05*Bt*Math.cos(J.a),(.3*Bt+.7*se)/ko)):(J.o.rotation.x=-je(70+8*Math.sin(Nt*1.1+J.k))*Bt,J.o.position.z+=(.1*Bt+.7*se)/ko)}for(let J of Se){let Ot=J.side===0?V:rt,Bt=En(Ot,.3+J.s,.8+J.s);J.o.position.copy(J.home),J.o.position.z+=J.out*Bt*(1+1.2*se+.15*Math.sin(Nt*.8+J.s*9))/ko,J.wheel.rotation.z=J.rate*Nt*(1+4*Bt)}for(let J of we){let Ot=J.side===0?V:rt,Bt=En(Ot,J.s,J.s+.5);it(J.o).position.z+=(.3*Bt+.8*se)/ko,J.o.rotation.y=.4*Bt*Math.sin(Nt*.7+J.s*7)}t.coil.emissiveIntensity=3.2*(1+1.5*gt),pe&&it(pe).scale.setScalar(1+.12*se);for(let J of It){let Ot=Math.pow(En(he,J.s,.95),.75);J.obj.position.copy(J.home).addScaledVector(J.dir,J.dist*Ot),J.obj.quaternion.copy(J.q0).multiply(K.setFromAxisAngle(J.axis,J.ang*Ot+.9*Nt*se));let Bt=En(he,J.s*.5,J.s*.5+.08);J.obj.scale.setScalar(Math.max(1e-4,Bt)),J.obj.visible=Bt>.001}};return bt({}),s.traverse(G=>{G.isMesh&&G.material&&(G.material.transparent||G.material.transmission>0)&&(G.castShadow=!1,r.includes(G)||r.push(G))}),{root:s,pose:bt,clear:r,M:t,slots:te,anchors:o,anchorAt:(G,W=new ye)=>{let Y=o[G];return Y.obj.updateWorldMatrix(!0,!1),W.copy(Y.at).applyMatrix4(Y.obj.matrixWorld)},teeth:ot,stalkSegs:Ct,ribs:Wt,mech:Se,coils:we}}var l0=i=>{let t=Math.min(1,Math.max(0,i));return t*t*t*(t*(t*6-15)+10)},Oi=(i,t,e)=>l0((i-t)/(e-t));function Gr(i,t,e,n,s,r=.008,o=0,a=Math.PI*2){let c=Math.sign(t-i)||1;return Po([[i+c*r,e],[t-c*r,n],[t,n-r],[t,n-s+r],[t-c*r,n-s],[i+c*r,e-s],[i,e-s+r],[i,e-r]],{a0:o,a1:a,segs:a-o<6?40:72})}var tc=(i,t,e,n,s)=>on(i,t,e,n,s).rotateY(-Math.PI/2);function c0(i,t,e){let n=new Pe(...i).normalize(),s=new Pe(...t),r=s.addScaledVector(n,-s.dot(n)).normalize(),o=new Pe().crossVectors(r,n);o.dot(new Pe(...e))<0&&o.negate();let a=new Pe().crossVectors(n,o);return new ln().setFromRotationMatrix(new fe().makeBasis(n,o,a))}var Qa=[.58,.156,.8],lp=[.58,.156,-.8];function up({seed:i=11,bake:t=!1,lightFan:e=!1}={}){let n=Tf(),s=li(i),r=new Ae,o=[],a="",c=(b,w,z,H=0,X=1,st=null,ht=null,ut=0,vt=null)=>{let ft=new Pe(...w).normalize();return o.push({obj:b,home:b.position.clone(),q0:b.quaternion.clone(),dir:ft,dist:z,s:H,f:X,spin:st,far:ht?new Pe(...ht):ft.clone().multiplyScalar(z*1.8+.25),rate:ut,raxis:vt,group:a}),b},l=[],h={},u=(b,w,z,H,X)=>{h[b]||(h[b]={obj:w,at:new Pe(z,H,X)})},d=(b,w=0,z=0,H=0)=>{let X=new Ae;return X.position.set(w,z,H),b.add(X),X},f=b=>[1,-1].map(w=>{let z=new Ae;return z.scale.z=w,b.add(z),z}),m=f(r),y=new Pe(1,0,0),x=new Pe(0,1,0),p=new Pe(0,0,1);a="head";let v=null,M=new Pe(1,.12,0),_=.38,E=li(i+66),S=d(r,M.x,M.y,M.z);c(S,[1,.08,0],.5,.35,1,null,[1.35,.18,0]);let g=f(S),T=new Pe(.88,1.06,1.06),I=b=>{let w=Math.pow(Math.min(1,Math.max(0,-b.y/_)),1.4);return b.z*=1-.52*w,b.x+=.19*w,b.y-=.12*w,b},C=b=>{let w=b.attributes.position,z=b.attributes.normal,H=new Pe,X=new Pe,st=[new Pe,new Pe,new Pe],ht=new Fe,ut=1e-4;for(let vt=0;vt<w.count;vt++){H.fromBufferAttribute(w,vt);let ft=I(H.clone());for(let Nt=0;Nt<3;Nt++){let ie=H.clone();ie.setComponent(Nt,ie.getComponent(Nt)+ut),st[Nt].copy(I(ie)).sub(ft).divideScalar(ut)}ht.set(st[0].x,st[1].x,st[2].x,st[0].y,st[1].y,st[2].y,st[0].z,st[1].z,st[2].z).invert().transpose(),X.fromBufferAttribute(z,vt).applyMatrix3(ht).normalize(),w.setXYZ(vt,ft.x,ft.y,ft.z),z.setXYZ(vt,X.x,X.y,X.z)}return b},F=(b,w=0)=>{let z=I(new Pe(...b).normalize().multiplyScalar(_+w));return new Pe(z.x*T.x,z.y*T.y,z.z*T.z)},P=d(S);P.scale.copy(T);let N=f(P);yt(P,C(new Ke(_-.022,64,48)),n.black),yt(P,C(Ys(_,.03,0,1.38,{segs:96})),n.shell),yt(P,C(Ys(_,.03,1.46,2.5,{segs:96})),n.shell),yt(P,on(-.36,-.28,.16,.235,.012),n.graphite);let $=F([.42,-.9,0]);yt(S,Ye(.12,.06,.16,.02),n.black,$.x-.02,$.y-.01,0),yt(S,Ye(.08,.03,.1,.01),n.graphite,$.x+.03,$.y-.04,0);for(let b of g){let w=[];for(let H=0;H<=16;H++){let X=H/16;w.push(F([.8,.62-1.5*X,.36-.24*X],.002))}yt(b,Br(w,.008,64,6),n.black);let z=[];for(let H=0;H<=11;H++){let X=.04+H*.085;z.push(new fe().makeTranslation(...F([.86,.56-1.45*X,.25-.19*X],-.002).toArray()))}zr(b,new Ke(.0095,10,8),n.graphite,z)}{let w=xe=>[.42*xe,.3*xe*xe],z=xe=>.068*Math.pow(1-xe,.7)+.006,H=(xe,he)=>{let[se,me]=w(xe),Oe=.42,R=.6*xe,Q=Math.hypot(Oe,R);return[se-R/Q*he,me+Oe/Q*he]},X=new Ci,st=28;for(let xe=0;xe<=st;xe++){let he=H(xe/st,-z(xe/st));xe?X.lineTo(...he):X.moveTo(...he)}for(let xe=st;xe>=0;xe--)X.lineTo(...H(xe/st,z(xe/st)));let ht=new Ci,ut=.14,vt=.9,ft=6;ht.moveTo(...H(ut,z(ut)-.014));for(let xe=0;xe<ft;xe++){let he=ut+(vt-ut)*xe/ft,se=ut+(vt-ut)*(xe+.55)/ft,me=ut+(vt-ut)*(xe+1)/ft;ht.lineTo(...H(he,z(he)-.002)),ht.lineTo(...H(se,z(se)+.04*(1-.4*(xe/ft)))),ht.lineTo(...H(me,z(me)-.002))}for(let xe=12;xe>=0;xe--){let he=ut+(vt-ut)*xe/12;ht.lineTo(...H(he,z(he)-.014))}let Nt=(xe,he,se)=>new Qi(xe,{depth:he,bevelEnabled:!0,bevelThickness:se,bevelSize:se*.8,bevelSegments:2,curveSegments:4}).translate(0,0,-he/2),ie=Nt(X,.044,.01),ge=Nt(ht,.028,.005);for(let xe of g){let he=d(xe,$.x+0,$.y-.01,.1),se=new Pe(.3,-.9,.3).normalize(),me=new Pe(1,0,-.25).addScaledVector(se,-new Pe(1,0,-.25).dot(se)).normalize(),Oe=new Pe().crossVectors(se,me);he.quaternion.setFromRotationMatrix(new fe().makeBasis(se,me,Oe)),yt(he,rs(.04,.04,.07,20),n.black),yt(he,rs(.022,.022,.08,16),n.gunmetal),yt(he,ie,n.shell),yt(he,ge,n.orange);for(let R of[.22,.42]){let[Q,gt]=w(R);yt(he,rs(.009,.009,.05,10),n.graphite,Q,gt,0)}c(he,[.6,-.6,.5],.12,.4,1,{axis:x,ang:.35},[.3,-.35,.3])}}for(let b of N){for(let H of[[.55,-.35,.76],[-.1,.4,.91]]){let X=new Pe(...H).normalize(),st=yt(b,Je(.016,.016,.012,20),n.orange);st.position.copy(I(X.clone().multiplyScalar(_+.001))),$s(st,X)}let w=new Pe(.62,-.62,.48).normalize(),z=d(b);z.position.copy(I(w.clone().multiplyScalar(_-.004))),$s(z,w),yt(z,Ye(.02,.05,.1,.008),n.black),yt(z,Ye(.024,.02,.03,.006),n.graphite,.002,0,.065)}let Z=new Pe(.46,.2,.86).normalize(),et=1.32;for(let b of g){let w=Z,z=d(b),H=d(z);u("lens",H,.12,0,0),H.position.copy(F(w.toArray())).addScaledVector(w,-.035*et),H.scale.setScalar(et),$s(H,w),yt(H,on(-.07,.076,.172,.214,.012),n.black),yt(H,on(.056,.086,.19,.228,.006),n.orange),yt(H,on(.036,.048,0,.174,.003),n.black),yt(H,on(.04,.07,.152,.176,.008),n.graphite),yt(H,on(.046,.062,.122,.155,.006),n.black),yt(H,on(.05,.058,.112,.124,.003),n.gunmetal),yt(H,on(.048,.054,.045,.12,.002),n.graphite);for(let ht=0;ht<10;ht++){let ut=ht/10*Math.PI*2,vt=yt(H,Ye(.006,.07,.03,.002),ht%2?n.black:n.graphite,.058,Math.cos(ut)*.082,Math.sin(ut)*.082);vt.rotation.x=ut+.6}let X=yt(H,new Ke(.075,48,24,0,Math.PI*2,0,1),n.lens);X.rotation.z=-Math.PI/2,X.position.x=.01,yt(H,on(.082,.09,.022,.032,.003),n.gunmetal),yt(H,Je(.016,.016,.008,24),n.amber,.088,0,0);let st=yt(H,new Ke(.2,72,36,0,Math.PI*2,0,.86),n.lensGlass);if(st.rotation.z=-Math.PI/2,st.position.x=.13-.2,st.castShadow=!1,c(z,[.4,.05,1],.24,.5,1,null,[.25,.05,.55]),!v){let ht=[...H.children],ut=[0,.14,.04,.22,.3,.38,.46,...Array(10).fill(.54),.66,.78,.8,1];v=ht.map((vt,ft)=>({o:vt,home:vt.position.clone(),q0:vt.quaternion.clone(),off:ut[ft]??.5,spin:ft>=7&&ft<17?0:ft%2?1.6:-1.3,blade:ft>=7&&ft<17})),u("barrel",ht[0],0,.2,0),u("iris",ht[6],0,.1,0),u("eyeInner",ht[17],0,.075,0),u("eyeGlass",ht[20],0,.2,0)}}let L=[];for(let b of g){let w=d(b,...F([.5,.84,.2],-.01).toArray());yt(w,new Ke(.038,24,16),n.black),yt(w,on(-.012,.012,.03,.052,.006).rotateZ(Math.PI/2),n.orange,0,.012,0);let z=[[0,0,0],[.04,.24,.05],[.2,.5,.12],[.5,.62,.2],[.82,.52,.27],[1.04,.28,.32],[1.14,.06,.34]].map(st=>new Pe(...st));yt(w,Br(z,.014,120,10),n.black);let H=new cn(z);for(let st=0;st<17;st++){let ht=.05+st*.053,ut=.023-st*5e-4,vt=yt(w,Je(ut,ut,st%3===1?.024:.044,16),st%3===1?n.orange:st%2?n.graphite:n.black);vt.position.copy(H.getPointAt(ht)),$s(vt,H.getTangentAt(ht))}let X=d(w);u("antenna",X,.14,0,0),X.position.copy(H.getPointAt(1)),$s(X,H.getTangentAt(1)),yt(X,Je(.019,.004,.13,20),n.orange,.06,0,0),yt(X,Je(.02,.02,.024,20),n.black,-.008,0,0),c(w,[.3,1,.3],.3,.45,1,{axis:p,ang:-.3},[.25,.75,.2]),L.push(w)}a="neck";let ct=d(r,.6,.1,0);u("collar",ct,0,.14,.28),c(ct,[1,0,0],.26,.4,1,null,[.95,.05,0]),yt(ct,Je(.17,.17,.42,40),n.black);for(let b=0;b<10;b++){let w=b/10*Math.PI*2+.06;yt(ct,on(-.035,.035,.255,.3,.01,{a0:w,a1:w+Math.PI*2/10-.12,segs:16}),b%2?n.graphite:n.orange)}yt(ct,on(-.06,.06,.2,.255,.008),n.graphite);let q=yt(ct,Lo(30,.272,.25,.035,.18),n.gunmetal,.075,0,0);yt(ct,on(-.12,-.06,.17,.3,.012),n.black);{let b=[];for(let w=0;w<9;w++){let z=(w+.5)/9*Math.PI*2;b.push(new fe().makeTranslation(.058,Math.cos(z)*.29,Math.sin(z)*.29))}zr(ct,Je(.013,.013,.016,12),n.steel,b)}a="thorax";let ot=d(r,0,.06,0);yt(ot,Je(.22,.22,.98,48),n.black,.07,0,0);let At=d(ot);c(At,[1,.15,0],.12,.3,.9,null,[.62,.42,0]),yt(At,Gr(.52,.34,.39,.41,.06,.016,-1.05,1.05),n.shell),yt(At,Gr(.52,.34,.39,.41,.06,.016,2.1,4.18),n.shell),yt(At,on(.5,.53,.3,.39,.006),n.graphite);for(let b of[.37,.43,.49])yt(ot,on(b-.018,b+.018,.22,.33,.006),b===.43?n.gunmetal:n.graphite);for(let b of m){let w=d(b,.43,.06,.3);yt(w,_r(16,.07,.06,.03,.015,4),n.gunmetal),yt(w,rs(.024,.024,.05,16),n.gunmetal,0,0,.012),yt(w,_r(10,.042,.034,.03,.01),n.graphite,0,-.1,.004)}[[.3,36,.355,.33,.045,n.graphite,6],[.17,30,.335,.31,.05,n.gunmetal,5]].forEach(([b,w,z,H,X,st,ht],ut)=>{let vt=d(ot,b,0,0);ut===0&&u("gears",vt,0,.12,.32),yt(vt,Lo(w,z,H,X,.22,ht),st),yt(vt,on(-X/2-.006,X/2+.006,.22,.26,.006),n.black),c(vt,[ut?-.5:.5,.05,0],.14,.55,1,{axis:y,ang:.6*(ut?1:-1)},[ut?.12:.42,-.08,0],ut?.7:-.5,y)});{let b=d(ot);c(b,[0,1,0],.06,.6,1,{axis:y,ang:.4},[.05,.3,0],.3,y);for(let w=0;w<14;w++){let z=w/14*Math.PI*2;yt(b,Je(.03,.03,.08,18),w%2?n.black:n.graphite,.235,Math.cos(z)*.29,Math.sin(z)*.29),yt(b,Je(.033,.033,.014,18),w%2?n.gunmetal:n.graphite,.235,Math.cos(z)*.29,Math.sin(z)*.29)}}for(let b of[.335,.135])yt(ot,on(b-.007,b+.007,.24,.345,.003),b>.2?n.orange:n.gunmetal);let re=d(ot);u("ringC",re,.04,.24,.3),c(re,[0,1,0],.08,.5,1,null,[0,.82,0]);let dt=.5;for(let[b,w]of[[-Math.PI/2+dt,Math.PI/2-dt],[Math.PI/2+dt,3*Math.PI/2-dt]]){yt(re,Gr(.12,-.04,.395,.39,.075,.018,b,w),n.shell);for(let z of[.07,.01])yt(re,on(z-.005,z+.005,.37,.396,.002,{a0:b+.02,a1:w-.02,segs:40}),n.black)}{let b=d(ot,-.09,0,0);yt(b,Lo(40,.36,.335,.04,.22,8),n.graphite),yt(b,on(-.03,.03,.22,.26,.006),n.black),c(b,[-.3,0,0],.14,.55,1,{axis:y,ang:.9},[-.3,-.1,0],.45,y);let w=d(ot);u("act",w,-.18,-.16,.26),c(w,[0,-1,0],.06,.6,1,null,[-.05,-.55,0]);for(let z=0;z<11;z++){let H=z/11*Math.PI*2+.2,X=d(w,-.18,Math.cos(H)*.28,Math.sin(H)*.28);yt(X,Je(.034,.034,.1,20),n.black),yt(X,Je(.038,.038,.018,20),z===3?n.orange:n.gunmetal,.05,0,0),yt(X,Je(.012,.012,.06,12),n.steel,-.07,0,0)}}let Gt=d(ot);c(Gt,[-1,0,0],.12,.35,.95,null,[-.55,.3,0]);for(let[b,w]of[[-Math.PI/2+.38,Math.PI/2-.38],[Math.PI/2+.38,3*Math.PI/2-.38]])yt(Gt,Gr(-.25,-.42,.34,.29,.07,.016,b,w),n.shell),yt(Gt,on(-.36,-.348,.29,.33,.003,{a0:b+.02,a1:w-.02,segs:40}),n.black);yt(Gt,on(-.26,-.235,.24,.335,.008),n.graphite),[[.33,.56,.455,.44,-.9,.9],[-.06,.15,.455,.45,-.75,.75]].forEach(([b,w,z,H,X,st],ht)=>{let ut=d(ot);if(ht===0&&u("plate",ut,.45,.47,0),yt(ut,Gr(w,b,H,z,.04,.012,X,st),n.shell),yt(ut,Gr(w-.012,b+.012,H-.04,z-.04,.012,.004,X+.04,st-.04),n.graphite),yt(ut,Je(.02,.02,w-b+.04,16),n.black,(b+w)/2,.41,0),ht===0){for(let vt=0;vt<4;vt++){let ft=-.36+vt*.24;yt(ut,Ye(.09,.012,.028,.005),n.black,b+.07,Math.cos(ft)*.457,Math.sin(ft)*.457).rotation.x=-ft}yt(ut,Gr(w-.03,w-.06,.448,.447,.01,.003,-.6,.6),n.orange)}else for(let vt of[-.45,.45])yt(ut,Je(.015,.015,.01,16).rotateZ(Math.PI/2),n.graphite,.04,Math.cos(vt)*.455,Math.sin(vt)*.455).rotation.x=-vt;c(ut,[.1*(1-ht*2),1,0],.34+ht*.06,.02+ht*.05,.75,{axis:p,ang:.25*(1-ht*2)},[.25*(1-ht*2),1.15+ht*.25,0])});{let b=d(ot);c(b,[0,1,0],.05,.6,1,null,[0,.5,0]);for(let z=0;z<10;z++){let H=z/10*Math.PI*2+.31,X=Math.cos(H)*.375,st=Math.sin(H)*.375;yt(b,Je(.014,.014,.58,12),z%3===0?n.steel:n.black,.1,X,st),yt(b,Ye(.04,.05,.05,.01),n.graphite,.24,X,st).rotation.x=-H,yt(b,Je(.022,.022,.016,14),n.gunmetal,-.06,X,st)}let w=[];for(let z=0;z<24;z++){let H=z/24*Math.PI*2;for(let[X,st]of[[.33,.27],[.2,.25],[-.06,.26]])w.push(new fe().makeTranslation(X,Math.cos(H)*st,Math.sin(H)*st))}zr(b,Je(.011,.011,.03,8),n.steel,w)}{let b=d(ot);u("core",b,.04,-.06,.33);let w=new Map,z=new fe,H=new fe,X=new fe,st=new fe,ht=(ft,Nt,ie=null)=>{let ge=ie?ft.applyMatrix4(ie):ft;w.has(Nt)||w.set(Nt,[]),w.get(Nt).push(ge.applyMatrix4(st))},ut=(ft,Nt,ie)=>new fe().makeTranslation(ft,Nt,ie),vt=[ft=>{ht(Je(.016*ft,.016*ft,.07*ft,14),n.black,ut(0,.02*ft,0)),ht(Je(.006*ft,.006*ft,.06*ft,8),n.steel,ut(.06*ft,.02*ft,0)),ht(Ye(.018*ft,.024*ft,.022*ft,.004*ft),n.graphite,ut(.095*ft,.02*ft,0))},ft=>ht(Br([[-.06*ft,.005,0],[-.02*ft,.045*ft,.015*ft],[.03*ft,.05*ft,.03*ft],[.07*ft,.008,.035*ft]],.008*ft,20,8),s()<.8?n.black:n.graphite),ft=>{ht(Ye(.1*ft,.008,.066*ft,.003),n.pcb,ut(0,.004,0));for(let Nt=0;Nt<4;Nt++)ht(Ye(.018*ft,.008,.016*ft,.002),n.black,ut((-.03+Nt%2*.04)*ft,.011,(Nt<2?-.015:.015)*ft));for(let Nt=0;Nt<6;Nt++)ht(new Ai(.005*ft,.003,.008*ft),n.steel,ut((-.04+Nt*.016)*ft,.009,.028*ft))},ft=>{ht(Ye(.07*ft,.01,.024*ft,.005),n.black,ut(0,.005,0)),ht(new Ze(.008*ft,.008*ft,.008,12),n.steel,ut((s()-.5)*.04*ft,.012,0))},ft=>{ht(_r(10+Math.floor(s()*6),.034*ft,.027*ft,.012,.006).rotateX(Math.PI/2),n.graphite,ut(0,.012,0)),ht(new Ze(.01*ft,.01*ft,.02,12),n.gunmetal,ut(0,.016,0))},ft=>{let Nt=3+Math.floor(s()*2);for(let ie=0;ie<Nt;ie++){let ge=(ie-(Nt-1)/2)*.012*ft;ht(Br([[-.08*ft,.006,ge],[-.02*ft,.022*ft,ge*1.4],[.04*ft,.018*ft,ge*1.2],[.09*ft,.006,ge]],.0045*ft,20,6),ie%3===2?n.graphite:n.black)}},ft=>{ht(Ye(.04*ft,.03*ft,.034*ft,.006*ft),s()<.5?n.graphite:n.black,ut(0,.015*ft,0)),ht(new Ze(.007*ft,.007*ft,.01,6),n.steel,ut(.006*ft,.032*ft,.004*ft))}];for(let ft=0;ft<260;ft++){let Nt=-.42+s()*.94,ie=s()*Math.PI*2,ge=.22+Math.pow(s(),1.4)*.12;st=z.makeTranslation(Nt,Math.cos(ie)*ge,Math.sin(ie)*ge).clone().multiply(H.makeRotationX(ie)).multiply(X.makeRotationY(s()*Math.PI*2)),vt[Math.floor(s()*vt.length)](.8+s()*.6)}for(let[ft,Nt]of w)yt(b,oh(Nt),ft);c(b,[0,-.2,0],.04,.6,1,null,[0,-.12,0])}yt(ot,Ye(.66,.14,.34,.04),n.black,.1,-.27,0),yt(ot,Ye(.52,.05,.4,.02),n.graphite,.1,-.2,0);{let b=[[[[.5,.16,.12],[.42,.36,.24],[.28,.36,.34],[.2,.22,.4]],.018,n.black],[[[.52,-.08,.2],[.36,-.12,.4],[.16,-.04,.42],[-.04,.02,.4],[-.24,0,.32]],.016,n.black],[[[.48,.04,.24],[.34,.2,.4],[.16,.26,.42],[-.02,.2,.4]],.012,n.graphite],[[[.46,-.16,.2],[.3,-.02,.42],[.1,.1,.43],[-.1,-.04,.4],[-.26,-.12,.3]],.011,n.black],[[[0,.34,.2],[.1,.4,.3],[.24,.36,.36]],.016,n.black],[[[.4,-.24,.12],[.22,-.3,.26],[.02,-.26,.3],[-.2,-.18,.26]],.02,n.black],[[[.1,.32,.28],[-.04,.38,.22],[-.2,.32,.18],[-.34,.18,.12]],.014,n.graphite],[[[.26,-.2,.3],[.18,-.36,.3],[.04,-.38,.22]],.014,n.black]];for(let w of m)for(let[z,H,X]of b)yt(w,Br(z.map(([st,ht,ut])=>[st,ht+.06,ut]),H,64,10),X)}for(let b of m){let w=d(b,.3,-.12,.17);u("pad",w,.21,.02,0),$s(w,new Pe(.12,-.32,.94)),yt(w,Ys(.21,.03,0,1.12),n.shell),yt(w,Ys(.19,.008,.06,1.08),n.shellIn),yt(w,Ye(.03,.1,.036,.012),n.orange,.208,.03,0),yt(w,Ye(.03,.046,.02,.008),n.black,.214,.03,0);for(let[X,st]of[[-.1,.05]]){let ht=yt(w,Je(.012,.012,.01,16),n.orange,Math.sqrt(.04409999999999999-X*X-st*st),X,st);$s(ht,new Pe(ht.position.x,X,st))}c(w,[.2,-.3,1],.36,0,.7,{axis:y,ang:.35},[.25,-.45,.95]);let z=d(b,-.08,-.12,.16);$s(z,new Pe(-.12,-.45,.88)),yt(z,Ys(.12,.022,0,.9),n.shell),yt(z,Ys(.106,.008,.05,.86),n.shellIn),yt(z,Ye(.022,.022,.06,.008),n.black,.12,-.02,0),c(z,[-.3,-.6,1],.3,.08,.8,{axis:x,ang:-.3},[-.3,-.55,.85]);let H=d(b,.22,.04,.36);yt(H,_r(24,.1,.088,.026,.02,5),n.graphite),yt(H,_r(12,.052,.042,.028,.01),n.gunmetal,.14,.05,.006),yt(H,rs(.034,.034,.05,24),n.orange,0,0,.012),yt(H,rs(.02,.02,.05,20),n.gunmetal,.14,.05,.016),yt(H,rs(.011,.011,.03,12),n.steel,0,0,.045),c(H,[0,.2,1],.28,.5,1,{axis:p,ang:1.2},[.05,.35,.75],.9,p)}a="wings";let Zt={flight:[[[-.22,.1,.97],[0,1,0],[1,0,0]],[[-.45,0,.89],[0,1,0],[1,0,0]]],display:[[[[-.65,.45,.6],Qa,[0,1,0]],[[-.7,-.55,.45],Qa,[0,1,0]]],[[[.4,.22,.89],lp,[0,1,0]],[[.55,-.35,.76],lp,[0,1,0]]]]},oe=24,Kt=1,Ht=new Map,St=new Map,at=(b,w,z)=>{if(!b.has(w)){let H=w.clone();H.userData.base=w.opacity??1,H.userData.transparent=w.transparent,z&&(H.transparent=!0,H.depthWrite=!1),b.set(w,H)}return b.get(w)},Mt=[];for(let[b,w]of m.entries())for(let z of[!0,!1]){let H=hp(z?{S:2.9,C:.5}:{S:2.2,C:.52},n,s,l),X=z?d(w,.26,.33,.33):d(w,-.2,.08,.36);yt(X,Ye(.1,.05,.1,.016),n.graphite,0,-.04,-.04),yt(X,new Ke(.048,24,16),n.black),yt(X,tc(.02,.034,.03,.05,.004),z?n.orange:n.graphite);let st=[];for(let ie=0;ie<oe;ie++){let ge=H.group.clone(!0),xe=[];ge.traverse(se=>{(se.isInstancedMesh||se.userData.small||e&&se.isMesh&&(se.material===n.vein||se.material===n.veinCore))&&xe.push(se)});for(let se of xe)se.parent.remove(se);ge.traverse(se=>{se.isMesh&&(se.material=at(Ht,se.material,!0),se.castShadow=!1,se.receiveShadow=!1,se.renderOrder=4,l.push(se))});let he=d(X);he.add(ge),he.visible=!1,st.push(he)}H.group.traverse(ie=>{ie.isMesh&&(ie.material=at(St,ie.material,!1))});let ht=d(X),ut=d(ht),vt=d(ut);vt.add(H.group);let ft=new Pe(z?1.55:1.25,-.22,0);ut.position.copy(ft),vt.position.copy(ft).negate(),c(X,[-.1,.5,1],.4,.3,1,null,[-.15,.75,.95]);let Nt=z?0:1;Mt.push({side:b,fore:z,hinge:X,orient:ht,det:ut,C:ft,solid:H.group,ghosts:st,qF:c0(...Zt.flight[Nt]),qD:c0(...Zt.display[b][Nt])}),u(z?"hinge":"hinge2",X,0,.02,0),z&&u("wing",H.group,1.6,-.1,0)}a="legs";let Ft=[],mt=[[{at:[.44,-.25,.14],yaw:30,splay:14,a:[58,-62,-24],Lf:.4,Lt:1,Lr:.2},{at:[.13,-.27,.17],yaw:0,splay:22,a:[18,-46,-16],Lf:.46,Lt:1.1,Lr:.24},{at:[-.2,-.24,.14],yaw:-32,splay:18,a:[-30,-14,-18],Lf:.5,Lt:1.16,Lr:.26}],[{at:[.44,-.25,.14],yaw:22,splay:16,a:[44,-40,-12],Lf:.42,Lt:1.02,Lr:.21},{at:[.13,-.27,.17],yaw:-6,splay:20,a:[8,-36,-20],Lf:.44,Lt:1.06,Lr:.23},{at:[-.2,-.24,.14],yaw:-26,splay:18,a:[-18,-24,-6],Lf:.48,Lt:1.12,Lr:.25}]];for(let[b,w]of m.entries())for(let z of mt[b]){let H=yy(z,n);H.mount.position.set(...z.at),w.add(H.mount),c(H.mount,[0,-.6,1],.22,.25,.95,null,[0,-.55,.75]),Ft.push({side:b,idx:Ft.filter(st=>st.side===b).length,...H});let X=Ft.filter(st=>st.side===b).length;u(`knee${X}`,H.tib,0,0,.06),u(`hip${X}`,H.mount,0,0,.06),X===2&&u("foot",H.foot,0,0,.04)}a="abdomen";let Rt=(b,w,z,H,X,st)=>on(Math.min(b,w),Math.max(b,w),z,H,X,st),Tt=d(r,-.4,-.05,0);Tt.rotation.z=18*ss;let Vt=.66;u("waist",Tt,-.33,.1,.06),yt(Tt,Je(.045,.045,Vt+.08,20),n.black,-Vt/2,0,0),yt(Tt,Rt(-.03,.02,.06,.2,.012),n.black),yt(Tt,Rt(-.05,-.03,.06,.15,.005),n.gunmetal),yt(Tt,Rt(-.064,-.05,.05,.11,.004),n.glow);let Dt=[];for(let b=0;b<5;b++){let w=-.075-b*.112,z=d(Tt);yt(z,vs(w,w-.088,Io(.084-b*.003,.08-b*.003,.3),{},20),b%2?n.graphite:n.black),yt(z,Rt(w-.038,w-.05,.07,.088-b*.003,.003),n.gunmetal),yt(z,Rt(w-.094,w-.106,.04,.072,.003),n.glow),c(z,[-1,0,0],.02+.015*b,.4,1,null,[-.08-.06*b,0,0]),Dt.push(z)}let ae=d(Tt,-Vt-.02,0,0);ae.rotation.z=10*ss;let pe=1.56,Se=b=>b<.32?.12+.29*Math.pow(Math.sin(b/.32*Math.PI/2),.75):.065+.345*(1-Math.pow((b-.32)/.68,1.6)),we=b=>-b*pe;yt(ae,Rt(.02,-.04,.05,.11,.008),n.gunmetal),yt(ae,vs(0,-pe,b=>Se(b)*.74,{},60),n.black);let De=(b,w,z,H)=>{let X=[],st=[];for(let ht=0;ht<=12;ht++){let ut=b+(w-b)*ht/12;X.push([we(ut),Se(ut)+z]),st.push([we(ut),Se(ut)+z-H])}return Po([...X,...st.reverse()],{segs:72})},O=5,Wt=.045,zt=.9,$t=(zt-Wt)/O,Ct=new Ke(.0075,10,8),le=[];for(let b=0;b<O;b++){let w=d(ae),z=Wt+b*$t,H=z+$t*.6;yt(w,De(z,H,.012,.05),n.shell);let X=(z+H)/2;yt(w,Rt(we(X)+.006,we(X)-.006,Se(X)-.02,Se(X)+.016,.002),n.black);let st=[];for(let ht of[z+.012,H-.012]){let ut=Math.round(22*Se(ht)/.3);for(let vt=0;vt<ut;vt++){let ft=(vt+(ht>X?.5:0))/ut*Math.PI*2,Nt=Se(ht)+.008;st.push(new fe().makeTranslation(we(ht),Math.cos(ft)*Nt,Math.sin(ft)*Nt))}}if(zr(w,Ct,n.graphite,st),b<O-1){let ht=H,ut=Wt+(b+1)*$t,vt=we(ht),ft=we(ut),Nt=Se((ht+ut)/2),ie=(vt+ft)/2,ge=vt-ft;yt(w,Rt(vt-ge*.18,ft+ge*.18,Nt*.6,Nt*.93,.004),n.glow);let xe=12;for(let he=0;he<xe;he++){let se=he/xe*Math.PI*2+b*.4,me=Math.cos(se)*Nt*.92,Oe=Math.sin(se)*Nt*.92;he%3===0?yt(w,Je(.024,.024,ge*.8,14),n.black,ie,me,Oe):he%3===1&&(yt(w,Ye(ge*.5,.026,.034,.008),n.graphite,ie,me,Oe).rotation.x=-se)}yt(w,Lo(30,Nt*.9,Nt*.84,.016,Nt*.55,0),n.gunmetal,vt-.01,0,0),yt(w,Lo(30,Nt*.9,Nt*.84,.016,Nt*.55,0),n.graphite,ft+.01,0,0)}b===0&&u("s1",w,we(X),Se(X)*.8,Se(X)*.7),b===1&&u("gearA",w,we(H+.03),Se(H)*.6,Se(H)*.7),b===3&&u("capsule",w,we(X),Se(X)*.4,Se(X)*.95),c(w,[-1,0,0],.03+.03*b,.3,1,null,[-.06-.09*b,0,0]),le.push(w)}let Yt=d(ae),ce=we(zt);u("sting",Yt,ce-.6,0,.04),yt(Yt,vs(ce+.02,we(1)-.02,b=>(Se(zt)+.006)*(1-.5*b),{},16),n.black),yt(Yt,Rt(ce-.03,ce-.05,Se(zt)*.7,Se(zt)+.012,.004),n.gunmetal),yt(Yt,Rt(we(1)+.01,we(1)-.02,.03,.062,.004),n.glow);let D=we(1)-.02,A=d(Yt,D,0,0),_t=vs(0,-.66,b=>.068*Math.pow(1-b,.9)+.002,{},32);yt(A,_t,n.sting),yt(A,_t,n.stingRim).renderOrder=5,yt(A,vs(-.02,-.5,b=>.018*(1-b)+.001,{},12),n.stingCore),yt(A,Je(.03,.03,.36,18),n.gunmetal,.18,0,0);for(let b of[.09,.19,.29])yt(A,Rt(b-.008,b+.008,.02,.038,.003),n.glow);yt(A,Rt(-.06,-.075,.05,.064,.003),n.orange),yt(A,Rt(0,-.03,.03,.058,.004),n.black),c(Yt,[-1,0,0],.26,.3,1,null,[-.6,0,0]);let kt=d(r),Pt=[],Qt=M.clone().add(new Pe(.5,.04,.865).normalize().multiplyScalar(_)),ee=Qt.clone().add(new Pe(...Qa).multiplyScalar(7.6)),Lt=new Ir(Qt,ee),It=new Pe,te=(b,w,z,H,X)=>{let st=new Pe,ht=new Pe,ut=0;for(let ft=0;ft<12;ft++){st.set(s()*2-1,s()*2-1,s()*2-1),st.x*=1.6,st.normalize(),ut=H+(X-H)*s(),ht.set(w[0]+st.x*z,w[1]+st.y*z,w[2]+st.z*z);let Nt=ht.clone().addScaledVector(st,ut*.45);if(Lt.closestPointToPoint(Nt,!0,It).distanceTo(Nt)>.34&&Nt.distanceTo(M)>_+.12)break}b.position.copy(ht),b.rotation.set(s()*6.28,s()*6.28,s()*6.28),kt.add(b),b.updateMatrixWorld(!0);let vt=new Fn().setFromObject(b).getBoundingSphere(new mi).radius<.1;Pt.push({obj:b,home:b.position.clone(),q0:b.quaternion.clone(),dir:st,dist:ut,spin:new Pe(s()-.5,s()-.5,s()-.5).normalize(),ang:1+s()*2.5,s:s()*.15,small:vt,keep:!0})},de=[[.15,.06,0],[-.7,-.15,0],[.8,.12,0]],K=()=>de[Math.floor(s()*de.length)];for(let b=0;b<40;b++){let w=new Ae,z=.016+s()*.032;yt(w,new Ke(z,20,14),n.black),b%8===0&&yt(w,new ni(z*1.02,z*.22,8,24),n.orange),te(w,K(),.25,2,5.6)}for(let b=0;b<22;b++){let w=new Ae;yt(w,new Ke(.012+s()*.022,16,12),n.black),te(w,K(),.3,.5,1.4)}for(let b=0;b<12;b++){let w=new Ae;b%3===0?(yt(w,Je(.028,.028,.09,20),n.orange),yt(w,Je(.03,.03,.028,20),n.black,-.055,0,0)):(yt(w,Je(.013,.013,.08,12),n.steel,.04,0,0),yt(w,Je(.026,.026,.024,6),n.black)),te(w,K(),.2,1.6,4.6)}for(let b=0;b<6;b++){let w=new Ae,z=.32+s()*.2,H=.15+s()*.3,X=H+.35+s()*.35,st=s()*6,ht=st+.6+s()*.9,ut=yt(w,Ys(z,.03,H,X,{a0:st,a1:ht,segs:24}),n.shell);ut.position.x=-z,b<2&&(yt(w,Ys(z+.004,.014,H+(X-H)*.2,X-.02,{a0:st+.03,a1:ht-.03,segs:20}),n.orange).position.x=-z),te(w,K(),.3,1.4,3.4)}for(let b=0;b<10;b++){let w=new Ae;if(b%2){let z=.05+s()*.04;yt(w,_r(12+Math.floor(s()*8),z,z*.84,.022,z*.3,4),n.graphite)}else yt(w,tc(-.008,.008,.025,.05,.004),b%4?n.graphite:n.orange);te(w,K(),.25,1.4,4.4)}for(let b=0;b<5;b++){let w=new Ae,z=.24+s()*.12;yt(w,Ye(z,.085,.1,.018),n.orange);for(let H of[-1,1])yt(w,Ye(.04,.092,.106,.012),n.black,H*z/2,0,0);yt(w,Ye(z*.5,.02,.06,.006),n.graphite,0,.045,0),yt(w,rs(.014,.014,.12,12),n.steel,z*.2,0,0),te(w,K(),.3,2,3.6)}for(let b=0;b<4;b++){let w=new Ae,z=.5+s()*.25;yt(w,on(-.055,.055,.25,.34,.014,{a0:0,a1:z,segs:16}),n.orange).position.y=-.295,yt(w,on(-.06,.06,.22,.252,.006,{a0:.04,a1:z-.04,segs:16}),n.graphite).position.y=-.295,yt(w,Je(.014,.014,.024,10),n.steel,.058,0,.08),te(w,K(),.3,1.8,3.2)}for(let b=0;b<3;b++){let w=new Ae;yt(w,Ye(.12,.08,.1,.016),n.shell),yt(w,Ye(.124,.03,.104,.01),n.orange,0,.032,0),te(w,K(),.3,1.2,3.2)}{let b=Math.pow(Oi(.4,0,.95),.75),w=[[-.5,1.32,.3],[.45,1.6,-.3],[-1.3,1.05,-.25],[1.75,.95,-.55],[-1.8,-.1,.95],[-.95,-.9,.9],[.2,1.12,.8]];for(let[z,H,X]of w){let st=new Ae,ht=.32+s()*.14;yt(st,Ye(ht,.11,.13,.024),n.orange),yt(st,Ye(ht*.4,.114,.05,.01),n.shell,-ht*.12,0,.044);for(let Nt of[-1,1])yt(st,Ye(.05,.12,.14,.016),n.black,Nt*ht/2,0,0);yt(st,rs(.016,.016,.16,12),n.steel,ht*.22,0,0);let ut=new Pe(.1+(s()-.5)*.3,.1,(s()-.5)*.2),vt=new Pe(z,H,X).sub(ut),ft=vt.length()/b;vt.normalize(),st.position.copy(ut),st.rotation.set(s()*6.28,s()*6.28,s()*6.28),kt.add(st),Pt.push({obj:st,home:ut.clone(),q0:st.quaternion.clone(),dir:vt,dist:ft,spin:new Pe(s()-.5,s()-.5,s()-.5).normalize(),ang:.8+s()*1.2,s:0})}}for(let[b,w,z,H,X,st]of[[{S:1.85,C:.46,u0:0,sleeve:!0},[-.3,.44,.55],[-.93,0,.37],2.9,[-.92,.1,.38],[.1,1,0]],[{S:1.7,C:.44,u0:.62},[.2,.45,.1],[-.25,1,.1],1.9,[.35,-.9,-.2],[1,.2,0]]]){let ht=hp(b,n,s,l),ut=d(kt,...w),vt=d(ut);vt.quaternion.copy(c0(X,Qa,st)),vt.add(ht.group),ht.group.position.x=b.u0?-b.S*(b.u0+(1-b.u0)/2):-b.S*.55,Pt.push({obj:ut,home:ut.position.clone(),q0:ut.quaternion.clone(),dir:new Pe(...z).normalize(),dist:H,spin:new Pe(.2,1,.3).normalize(),ang:.5,s:.04})}{let b=new Pe(...Qa).normalize();r.updateMatrixWorld(!0);let w=[];for(let X=0;X<=8;X++)w.push(Tt.localToWorld(new Pe((-Vt-.1)*(X/8),0,0)));for(let X=0;X<=6;X++)w.push(ae.localToWorld(new Pe(-pe-.7*(X/6),0,0)));for(let[X,st]of[[0,0],[.08,-.18],[.2,-.34]])w.push(S.localToWorld(new Pe($.x+X,$.y+st,.12)));let z=new fe().copy(r.matrixWorld).invert();for(let X of w)X.applyMatrix4(z);let H=X=>Math.pow(Oi(.4,X.s,.95),.75);for(let X of Pt){for(let st=0;st<3;st++){let ht=X.home.clone().addScaledVector(X.dir,X.dist*H(X)),ut=!1;for(let vt of w){let ft=ht.clone().sub(vt),Nt=ft.dot(b);if(Nt<-.4)continue;let ie=ft.addScaledVector(b,-Nt),ge=ie.length();if(ge<.26){ge<.001&&ie.set(0,1,0),X.home.addScaledVector(ie.normalize(),.3-ge),ut=!0;break}}if(!ut)break}X.obj.position.copy(X.home)}}let U=new ln,B=new ln,j=n.stingCore.emissiveIntensity,nt=({explode:b=0,flap:w=0,flapAmp:z=0,display:H=1,t:X=0,blur:st=1,reach:ht=1,sub:ut={},subReach:vt=.75,eye:ft=0,wingOut:Nt=0,wingFlip:ie=0,legK:ge=0,stingK:xe=0,spinT:he=X}={})=>{let se=Math.min(1,Math.max(0,b)),me=Oi(se,.45,1),Oe=1+(ht-1)*me;for(let V of o){let rt=ut[V.group]||0,Ut=Math.max(se,rt),Et=Oi(Ut,V.s,V.f),J=Oi(Ut,.45,1)*(rt>se?vt:ht);V.obj.position.copy(V.home).addScaledVector(V.dir,V.dist*Et).addScaledVector(V.far,J),(V.spin||V.rate)&&(V.obj.quaternion.copy(V.q0),V.spin&&V.obj.quaternion.multiply(U.setFromAxisAngle(V.spin.axis,V.spin.ang*Et)),V.rate&&V.obj.quaternion.multiply(U.setFromAxisAngle(V.raxis,V.rate*he)))}q.rotation.x=-.4*he;for(let V of v)V.o.position.copy(V.home),V.o.position.x+=V.off*.72*ft,V.o.quaternion.copy(V.q0),V.blade?(V.o.position.y*=1+.55*ft,V.o.position.z*=1+.55*ft,V.o.quaternion.multiply(U.setFromAxisAngle(y,1.1*ft+.25*ft*Math.sin(he*2)))):V.spin&&V.o.quaternion.multiply(U.setFromAxisAngle(y,V.spin*ft*(1+.35*he)));for(let V of Pt){let rt=Math.pow(Oi(se,V.s,.95),.75);V.obj.position.copy(V.home).addScaledVector(V.dir,V.dist*rt*Oe),V.obj.quaternion.copy(V.q0).multiply(U.setFromAxisAngle(V.spin,V.ang*rt+.9*he*me));let Ut=Oi(se,V.s*.5,V.s*.5+.08);V.obj.scale.setScalar(Math.max(1e-4,Ut)),V.obj.visible=Ut>.001&&V.keep!==!1}let R=l0(H),Q=Oi(z,3,14)*st;for(let V of Ht.values())V.opacity=Math.min(1,V.userData.base*Q*(V.userData.base<.5?6:1.35)*Kt/oe);for(let V of St.values()){let rt=1-Q,Ut=rt<.999||V.userData.transparent;V.transparent!==Ut&&(V.transparent=Ut,V.needsUpdate=!0),V.opacity=V.userData.base*rt}let gt=(V,rt,Ut)=>{V.slerpQuaternions(rt.qF,rt.qD,R),V.premultiply(U.setFromAxisAngle(y,-z*Math.sin(Ut)*ss)),V.multiply(B.setFromAxisAngle(y,z*.4*Math.cos(Ut)*ss))};for(let V of Mt){let rt=w+(V.fore?0:.7);gt(V.orient.quaternion,V,rt);let Ut=V===Mt[0],Et=Ut?Nt:0,J=Ut?ie:0;V.det.position.set(V.C.x+.9*Et,V.C.y-.1*Et,V.C.z+.8*Et),V.det.rotation.set(Math.PI*2*J,.3*Math.sin(Math.PI*J),.35*Et),V.solid.visible=Q<.999,V.ghosts.forEach((Ot,Bt)=>{Ot.visible=Q>.001&&Bt%Kt===0,Ot.visible&&gt(Ot.quaternion,V,rt+Bt/oe*Math.PI*2)})}for(let V of Ft){let rt=V.side===0&&V.idx===1?ge:0;V.pose(se,he,rt),rt&&(V.mount.position.z+=.32*rt,V.mount.position.y-=.08*rt)}L.forEach((V,rt)=>V.rotation.x=.04*Math.sin(X*1.7+rt)),A.position.x=D-.34*xe,n.stingCore.emissiveIntensity=j*(1+1.6*xe)};if(nt({}),t){let b=new Set([r,q,...o.map(H=>H.obj),...Pt.map(H=>H.obj),...v.map(H=>H.o),...L]);for(let H of Mt)for(let X of[H.hinge,H.orient,H.det,H.solid,...H.ghosts])b.add(X);for(let H of Ft)for(let X of[H.mount,...H.anim])b.add(X);let w=H=>{for(let X of["position","normal"]){let st=H.attributes[X].array;for(let ht=0;ht<st.length;ht+=9)for(let ut=0;ut<3;ut++){let vt=st[ht+3+ut];st[ht+3+ut]=st[ht+6+ut],st[ht+6+ut]=vt}}},z=H=>{let X=new Map,st=(ht,ut)=>{for(let vt of[...ht.children]){if(b.has(vt)||vt.isInstancedMesh){z(vt);continue}vt.updateMatrix();let ft=ut.clone().multiply(vt.matrix);if(vt.isMesh){let Nt=`${vt.material.uuid}|${vt.renderOrder}|${vt.castShadow}`;X.has(Nt)||X.set(Nt,{mat:vt.material,ro:vt.renderOrder,cast:vt.castShadow,geos:[]});let ie=vt.geometry.index?vt.geometry.toNonIndexed():vt.geometry.clone();ie.applyMatrix4(ft),ft.determinant()<0&&w(ie),X.get(Nt).geos.push(ie)}st(vt,ft),(vt.isMesh||vt.children.length===0)&&ht.remove(vt)}};st(H,new fe);for(let ht of X.values()){let ut=new Ce(oh(ht.geos),ht.mat);ut.renderOrder=ht.ro,ut.castShadow=ht.cast,ut.receiveShadow=!0,H.add(ut)}};z(r),l.length=0}r.traverse(b=>{b.isMesh&&b.material&&(b.material.transparent||b.material.transmission>0)&&(b.castShadow=!1,l.includes(b)||l.push(b))});let lt=[n.shell,n.shellIn],pt=[];r.traverse(b=>{b.isMesh&&lt.includes(b.material)&&pt.push(b)});let it=b=>{for(let w of lt){let z=b>.001;w.transparent!==z&&(w.transparent=z,w.needsUpdate=!0),w.opacity=1-.8*b,w.depthWrite=b<.5}},Xt={glass:n.glass.clone(),lensGlass:n.lensGlass.clone()},Jt=b=>{for(let[w,z]of[["glass",n.glass],["lensGlass",n.lensGlass]]){let H=Xt[w];z.transmission=b?0:H.transmission,z.transparent=b,z.opacity=b?w==="glass"?.22:.55:1,z.color.set(b&&w==="lensGlass"?"#101114":H.color),z.depthWrite=!b,z.needsUpdate=!0}},bt=b=>{Kt=Math.max(1,b|0)},ne=b=>{Pt.forEach((w,z)=>{w.small&&(w.keep=z*.6180339%1<b)})},G=new Set;r.traverse(b=>{b.isMesh&&b.material?.isMeshPhysicalMaterial&&G.add(b.material)});let W=new Map([...G].map(b=>[b,{clearcoat:b.clearcoat,iridescence:b.iridescence}])),Y=!1,k=b=>{if(b!==Y){Y=b;for(let[w,z]of W)w.clearcoat=b?0:z.clearcoat,w.iridescence=b?0:z.iridescence,b&&w.roughness>.25?w.roughness=Math.max(.22,w.roughness-.08):b||(w.roughness=w.userData.rough0??w.roughness),w.needsUpdate=!0}};for(let b of G)b.userData.rough0=b.roughness;return{root:r,pose:nt,clear:l,M:n,H:M,anchors:h,setXray:it,shellMeshes:pt,legs:Ft,setCheapGlass:Jt,setFanStep:bt,setCheapShading:k,setDebrisKeep:ne}}function hp({S:i,C:t,sleeve:e=!1,u0:n=0},s,r,o){let a=new Ae,c=n>0?0:.3,l=P=>t*.1*Math.sin(Math.PI*P*.85),h=P=>Math.sqrt(Math.max(0,1-P*P)),u=P=>l(P)-t*.4*(1-h(Math.max(0,(P-.72)/.28))),d=P=>P<=.62?l(P)-t*(.16+.84*Math.pow(Math.sin(P/.62*Math.PI/2),1.3)):l(P)-t*(.4+.6*h((P-.62)/.38)),f=P=>Math.max(0,u(P)-d(P)),m=(P,N,$=0)=>{let Z=f(P);return new Pe(c+P*i,u(P)-N*Z,t*.045*Math.sin(Math.PI*N)*Math.min(1,P*4)+$)},y=n,x=(P,N,$,Z,et)=>{let L=[],ct=[];for(let ot=0;ot<=Z;ot++){let At=P+(N-P)*ot/Z,wt=$(At);for(let re=0;re<=et;re++){let dt=m(Math.min(At,.9995),re/et*wt);L.push(dt.x,dt.y,dt.z)}}for(let ot=0;ot<Z;ot++)for(let At=0;At<et;At++){let wt=ot*(et+1)+At;ct.push(wt,wt+et+1,wt+1,wt+1,wt+et+1,wt+et+2)}let q=new Ve;return q.setAttribute("position",new Ee(L,3)),q.setIndex(ct),q.computeVertexNormals(),q},p=new Ce(x(y,1,()=>1,90,18),s.membrane);p.renderOrder=2,a.add(p),o.push(p);{let P=[];for(let L=0;L<=44;L++)P.push(m(.8+.1995*L/44,0));for(let L=26;L>=0;L--)P.push(m(.9+.0995*L/26,1));let N=[],$=[],Z=P.length;for(let L=0;L<Z;L++){let ct=P[Math.max(0,L-1)],q=P[Math.min(Z-1,L+1)],ot=q.x-ct.x,At=q.y-ct.y,wt=Math.hypot(ot,At)||1,re=L/(Z-1),dt=t*.075*Math.pow(Math.sin(Math.PI*re),.6),Gt=P[L];N.push(Gt.x,Gt.y,Gt.z,Gt.x+At/wt*dt,Gt.y-ot/wt*dt,Gt.z),L<Z-1&&$.push(L*2,L*2+1,L*2+2,L*2+1,L*2+3,L*2+2)}let et=new Ve;et.setAttribute("position",new Ee(N,3)),et.setIndex($),et.computeVertexNormals(),yt(a,et,s.orangeFilm)}let v=120,M=[];for(let P=0;P<=v;P++)M.push(m(y+(1-y)*P/v,0));for(let P=v;P>=0;P--)M.push(m(y+(1-y)*P/v,1));n>0&&M.push(m(y,.5),m(y,.02));let _=i*.0032,E=new cn(M,!1,"centripetal");a.add(new Ce(new mn(E,420,_,8,!1),s.rim)),yt(a,new mn(E,420,_*.34,5,!1),s.veinCore).castShadow=!1;{let P=[];for(let N=0;N<=30;N++)P.push(m(.84+.16*N/30,0));for(let N=30;N>=0;N--)P.push(m(.93+.07*N/30,1));yt(a,new mn(new cn(P,!1,"centripetal"),160,_*1.9,10,!1),s.orange)}if(n===0){let P=[];for(let $=0;$<=20;$++)P.push(m(.62*$/20,.015,.003));yt(a,new mn(new cn(P),80,i*.0068,10,!1),s.rim);let N=[];for(let $=0;$<=12;$++)N.push(m(.4*$/12,.02,.004));if(yt(a,new mn(new cn(N),40,i*.0048,8,!1),s.black),e){let $=[];for(let Z=0;Z<=12;Z++)$.push(m(.08+.34*Z/12,.015,.003));yt(a,new mn(new cn($),40,i*.0088,12,!1),s.orange)}}let S=7,g=[],T=[];for(let P=0;P<S;P++){let N=.07+P/(S-1)*.82,$=P<2?.97:.97-(P-1)*.055,Z=$-.32,et=r()*6,L=q=>{let ot=.12+.5*(P/S)+(N-.12-.5*(P/S))*l0(q/.35);return ot+=.014*Math.sin(q*13+et)+.006*Math.sin(q*31+et*2),q>Z&&(ot+=(1-ot)*Math.pow((q-Z)/($-Z),2.2)),Math.min(.995,Math.max(.01,ot))};T.push({sAt:L,uEnd:$});let ct=[];for(let q=Math.max(.02,y);q<=$+1e-6;q+=.02)ct.push(m(q,L(q)));ct.length>2&&g.push([ct,i*.00105])}for(let P of[2,4]){let N=.42+r()*.12,{sAt:$,uEnd:Z}=T[P],et=[];for(let L=N;L<=Math.min(.97,Z+.04);L+=.02){let ct=(L-N)/(Z+.04-N);et.push(m(L,Math.min(.995,$(L)+.12*Math.sqrt(Math.max(0,ct)))))}N>y&&et.length>2&&g.push([et,i*95e-5])}let I=[{sAt:()=>0,uEnd:1},...T],C=[];for(let P=0;P<I.length-1;P++){let N=I[P],$=I[P+1],Z=Math.min(N.uEnd,$.uEnd)-.03,et=Math.max(.1,y+.02)+r()*.06;for(;et<Z;){let L=N.sAt(et),ct=(r()-.5)*.03,q=$.sAt(et+ct);if(g.push([[m(et,L),m(et+ct*.5+(r()-.5)*.012,(L+q)/2),m(et+ct,q)],i*6e-4]),r()<.55&&C.push(m(et,L)),r()<.35&&C.push(m(et+ct,q)),r()<.3&&et>.3){let ot=[];for(let At=0;At<=4;At++){let wt=et+ct*.5+At*.02;ot.push(m(wt,N.sAt(wt)*.5+$.sAt(wt)*.5+.01*Math.sin(At+et*20)))}g.push([ot,i*6e-4])}et+=.035+r()*.05-(et>.6?.008:0)}}let F=yt(a,oh(g.map(([P,N])=>new mn(new cn(P),Math.max(4,P.length*3),N,5,!1))),s.vein);if(F.castShadow=!1,F.renderOrder=3,C.length){let P=new Ke(i*.0021,8,6);zr(a,P,s.veinCore,C.map(N=>new fe().makeTranslation(N.x,N.y,N.z))).castShadow=!1}{let P=[],N=($,Z)=>{let et=m($,Z),L=m($+.004,Z),ct=new ln().setFromUnitVectors(new Pe(1,0,0),L.sub(et).normalize());P.push(new fe().compose(et,ct,new Pe(1,1,1)))};for(let $ of[.14,.27,.4,.52,.64,.74])$>y+.02&&N($,0);for(let $ of[.3,.55,.78])$>y+.02&&N($,1);P.length&&zr(a,Ye(i*.03,i*.01,i*.01,i*.0035),s.black,P)}if(n===0){let P=u(0)-f(0)*.4;for(let N of[yt(a,Je(.028,.022,c+.02,20),s.black,(c+.02)/2,P*.5,0),yt(a,Ye(.1,.075,.07,.014),s.orange,c*.6,P*.45,0),yt(a,Ye(.022,.085,.078,.006),s.black,c*.6+.05,P*.45,0),yt(a,Je(.04,.04,.03,20),s.graphite,c*.25,P*.2,0),yt(a,Ye(.07,f(0)*1.1,.03,.01),s.graphite,c+.02,u(0)-f(0)*.45,.004)])N.userData.small=!0}return{group:a}}function yy(i,t){let e=new Ae,n=new Ae;n.rotation.y=i.yaw*ss,e.add(n);let s=new Ae;s.rotation.x=-i.splay*ss,n.add(s);let r=(p,v,M,_=0,E=!1)=>{let S=new Ae;S.position.y=_,p.add(S),yt(S,tc(-M/2,M/2,0,v,v*.3),t.black);for(let g of[-1,1]){let T=g*(M/2-.004),I=T+g*.012;yt(S,tc(Math.min(T,I),Math.max(T,I),v*.58,v*.84,.004),E&&g>0?t.orange:t.graphite);let C=g*M*.5,F=C+g*.016;yt(S,tc(Math.min(C,F),Math.max(C,F),0,v*.44,.006),t.graphite)}return yt(S,rs(v*.15,v*.15,M+.056,14),t.steel),S},o=p=>p.rotateZ(-Math.PI/2),a=r(s,.08,.1,0,!0),c=new Ae;c.rotation.z=i.a[0]*ss,s.add(c);let l=new Ae;c.add(l),yt(l,o(vs(0,i.Lf,Io(.054,.046,.18),{},32)),t.black,0,-.05,0);for(let p of[.3,.62])yt(l,o(on(i.Lf*p,i.Lf*p+.02,.048,.06,.004)),t.graphite,0,-.05,0);yt(l,Ye(.04,i.Lf*.32,.05,.01),t.black,.042,-.05-i.Lf*.45,.024),yt(l,Ye(.044,.018,.054,.006),t.gunmetal,.042,-.05-i.Lf*.3,.024),yt(l,o(Je(.012,.012,i.Lf*.62,12)),t.steel,-.062,-.05-i.Lf*.5,0),yt(l,o(Je(.02,.02,i.Lf*.3,12)),t.graphite,-.062,-.05-i.Lf*.28,0);for(let p of[.22,.78])yt(l,Ye(.026,.022,.026,.007),t.graphite,-.054,-.05-i.Lf*p,0);let h=new Ae;h.rotation.z=i.a[1]*ss,c.add(h);let u=r(h,.07,.11,0,!0);yt(h,o(vs(0,i.Lt,Io(.028,.024,.08),{},24)),t.black,0,-.06,0),yt(h,o(vs(i.Lt*.1,i.Lt*.9,Io(.042,.03,.09),{},40)),t.shell,0,-.06,0),yt(h,o(Je(.01,.01,i.Lt*.72,12)),t.black,.038,-.06-i.Lt*.46,0);for(let p of[.16,.78])yt(h,Ye(.024,.02,.022,.006),t.graphite,.034,-.06-i.Lt*p,0);yt(h,o(on(i.Lt*.92,i.Lt*.97,.022,.034,.004)),t.gunmetal,0,-.06,0),yt(h,Ye(.012,i.Lt*.4,.01,.004),t.graphite,-.036,-.06-i.Lt*.5,.026);let d=(p,v,M,_,E)=>{let S=yt(p,new ar(.015,v,10).translate(0,v/2,0),t.black,M,_,0);return S.rotation.z=E,S};for(let p of[.26,.4,.54,.68,.82])d(h,.095,-.036,-.06-i.Lt*p,2.2);for(let p of[-.02,.02])d(h,.1,-.02,-.06-i.Lt*.95,2.6).position.z=p;let f=new Ae;f.rotation.z=i.a[2]*ss,h.add(f);let m=r(f,.052,.08,0,!0);yt(f,o(vs(0,i.Lr,Io(.03,.025,.2),{},16)),t.black,0,-.04,0),yt(f,o(on(i.Lr*.45,i.Lr*.6,.024,.036,.004)),t.gunmetal,0,-.04,0);let y=r(f,.058,.064,-.08-i.Lr);for(let p of[-.022,.022]){yt(y,Br([[0,-.03,p],[.03,-.09,p],[.075,-.12,p*1.4],[.11,-.115,p*1.6]],.012,16,8),t.orange);let v=yt(y,new ar(.012,.05,10).rotateZ(-Math.PI/2),t.orange,.13,-.11,p*1.6);v.rotation.z=.25}for(let p of[.35,.75])d(f,.05,-.028,-.04-i.Lr*p,2.3);let x=.24;return{mount:e,tib:h,foot:y,anim:[l,h,f,y,a,u,m],pose(p,v=0,M=0){let _=Oi(p,.45,1),E=Oi(M,0,.45),S=Oi(M,.18,.65),g=Oi(M,.36,.85),T=Oi(M,.52,1);l.position.y=-x*.5*_-.16*E,h.position.y=-(i.Lf+.05)-x*_-.3*S,f.position.y=-(i.Lt+.07)-x*_-.3*g,y.position.y=-.08-i.Lr-.22*T;let I=7*v;a.rotation.z=I*E,u.rotation.z=-1.3*I*S,m.rotation.z=1.6*I*g,y.rotation.z=-2*I*T}}}for(let i of[Ws,Xs,qs])i.orange=vf;for(let i of[No,Uo,Fo])Object.assign(i,yf);var vh=document.getElementById("itm"),ui=(i,t=vh)=>t.querySelector(i),xh=(i,t=vh)=>[...t.querySelectorAll(i)],js=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Vr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),br=Math.PI/180,_h=matchMedia("(prefers-reduced-motion: reduce)"),My={tarantula:{stage:i=>Bf({canvas:i,floorY:r0,guides:{centre:[-.3,.1,0],scale:1.3}}),build:()=>Qf(),home:[66,10],apart:[72,20],parts:{eyes:{view:[78,8],dot:"lens"},leg:{view:[44,14],dot:"kneeR1"},abdomen:{view:[56,32],dot:"core"},head:{view:[84,16],dot:"visor"}},pose:(i,t,e)=>i.pose({explode:e.ex,spinT:e.spin,spinA:e.spinA,t:e.t,sub:t,reach:.7})},piranha:{stage:i=>Wf({canvas:i,floorY:sp,span:3.8}),build:()=>{let i=cp();return i.root.scale.x=-1,i},home:[-32,8],apart:[-52,8],parts:{optics:{view:[-62,14],dot:"lens"},wing:{view:[-24,13],dot:"fin"},leg:{view:[28,14],dot:"tailHub"},thorax:{view:[-14,34],dot:"gear"},abdomen:{view:[-48,0],dot:"jaw"}},pose:(i,t,e)=>i.pose({t:e.t,idle:1,eye:t.optics,fin:t.wing,finFlip:t.wing,lure:t.leg,rib:t.thorax,flare:.6*t.thorax,drop:t.abdomen,explode:e.ex,spinT:e.spin})},wasp:{stage:i=>Jf({canvas:i,floorY:-1.85}),build:()=>up({lightFan:!0}),home:[34,10],apart:[40,18],parts:{optics:{view:[82,6],dot:"lens"},wing:{view:[48,18],dot:"wing"},leg:{view:[26,6],dot:"knee2"},thorax:{view:[22,34],dot:"gears"},abdomen:{view:[-16,14],dot:"capsule"}},pose:(i,t,e)=>i.pose({explode:e.ex,flap:e.t*2*Math.PI*7.5,flapAmp:e.beat*32,t:e.spin,spinT:e.spin,reach:.62,sub:{thorax:t.thorax,abdomen:t.abdomen},eye:t.optics,wingOut:t.wing,wingFlip:t.wing,legK:t.leg,stingK:Vr(t.abdomen*2-1)})}};function Sy(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}vh&&Sy()&&by();function by(){let i={};for(let O of xh("[data-device]"))i[O.dataset.device]={name:O.dataset.name,intro:ui(".itm-intro",O),parts:Object.fromEntries(xh("[data-part]",O).map(Wt=>[Wt.dataset.part,{name:ui("h3",Wt).textContent,node:Wt}]))};document.documentElement.classList.add("itm-on");let t={dev:null,part:null,mode:"whole",amount:0,run:!_h.matches,auto:null},e=js("div","itm-ui");e.innerHTML=`<div class="itm-stage"><div class="itm-dots"></div></div><p class="itm-wait" role="status">Building the robot</p>
    <div class="itm-tabs" role="group" aria-label="Choose a robot"></div>
    <nav class="itm-list" aria-label="Parts"></nav>
    <div class="itm-card" aria-live="polite"><div class="itm-card-in"></div><div class="itm-step"><button type="button" class="itm-prev">Previous</button><span class="itm-count"></span><button type="button" class="itm-next">Next</button></div></div>
    <div class="itm-bar"><button type="button" class="itm-main"></button><label class="itm-range"><span>Together</span><input type="range" min="0" max="100" value="0" aria-label="How far apart the parts are"><span>Apart</span></label><button type="button" class="itm-run"></button></div>`,vh.append(e);let n=ui(".itm-stage",e),s=ui(".itm-dots",e),r=ui(".itm-list",e),o=ui(".itm-card-in",e),a=ui("input",e),c=ui(".itm-main",e),l=ui(".itm-run",e),h=ui(".itm-tabs",e),u=null,d=[{samples:8,ao:!1,shadow:4096,pr:2},{samples:4,ao:!1,shadow:2048,pr:1.5},{samples:4,ao:!1,shadow:2048,pr:1.25},{samples:2,ao:!1,shadow:1024,pr:1}],f=matchMedia("(max-width: 860px)").matches||(navigator.hardwareConcurrency||8)<5?2:1,m=[],y=()=>{let{pr:O,...Wt}=d[f];u.st.setQuality?.(Wt)};function x(O){u&&(u.st.renderer.dispose(),u.st.renderer.forceContextLoss(),u.canvas.remove());let Wt=js("canvas"),zt=My[O];n.prepend(Wt),Ft(Wt);let $t=zt.stage(Wt),Ct=zt.build(),le=Object.keys(zt.parts);($t.addBee||$t.addBody)(Ct),Ct.root.rotation.order="YXZ",$u(Ct.root),u={id:O,def:zt,st:$t,m:Ct,order:le,canvas:Wt,open:Object.fromEntries(le.map(Yt=>[Yt,0])),ex:0,t:0,spin:0,spinA:0,beat:t.run?1:0,kept:{}},v(),$u(Ct.root),y(),m=[]}let p=O=>O*O*(3-2*O),v=(O=u.open,Wt=u.ex,zt=u.beat)=>u.def.pose(u.m,Object.fromEntries(u.order.map($t=>[$t,p(Vr(O[$t]))])),{ex:Wt,t:u.t,spin:u.spin,spinA:u.spinA,beat:zt}),M=O=>t.mode==="part"&&O===t.part?1:0,_=()=>t.mode==="apart"?t.amount:0,E=()=>t.run&&t.mode==="whole"?1:0,S=new tt,g=new Fn,T=[];for(let O=0;O<110;O++){let Wt=1-2*(O+.5)/110,zt=Math.sqrt(1-Wt*Wt),$t=O*2.39996;T.push(new tt(Math.cos($t)*zt,Wt,Math.sin($t)*zt))}let I=O=>{for(;O;){if(!O.visible)return!1;O=O.parent}return!0},C=()=>{let O=[];return u.m.root.traverse(Wt=>{Wt.isMesh&&O.push(Wt)}),O};function F(O){let Wt=T.map(()=>[-1e9,null]);for(let zt of O){if(zt.isInstancedMesh?(zt.computeBoundingBox(),g.copy(zt.boundingBox)):(zt.geometry.boundingBox||zt.geometry.computeBoundingBox(),g.copy(zt.geometry.boundingBox)),g.isEmpty())continue;let $t=zt.geometry.attributes.position,Ct=zt.matrixWorld.elements;if(!zt.isInstancedMesh&&g.min.distanceTo(g.max)>.4)for(let le=0,Yt=Math.max(1,Math.floor($t.count/160));le<$t.count;le+=Yt){S.fromBufferAttribute($t,le).applyMatrix4(zt.matrixWorld);let ce=null;for(let D=0;D<T.length;D++){let A=S.x*T[D].x+S.y*T[D].y+S.z*T[D].z;A>Wt[D][0]&&(Wt[D][0]=A,Wt[D][1]=ce??=S.clone())}}else{let le=g.min.distanceTo(g.max)/2*Math.hypot(Ct[0],Ct[1],Ct[2]);g.getCenter(S).applyMatrix4(zt.matrixWorld);for(let Yt=0;Yt<T.length;Yt++){let ce=S.x*T[Yt].x+S.y*T[Yt].y+S.z*T[Yt].z+le;ce>Wt[Yt][0]&&(Wt[Yt][0]=ce,Wt[Yt][1]=S.clone().addScaledVector(T[Yt],le))}}}return[...new Set(Wt.map(zt=>zt[1]).filter(Boolean))]}let P=()=>Object.fromEntries(u.order.map(O=>[O,0]));function N(O){let Wt=C();v(P(),0,0),u.m.root.updateMatrixWorld(!0);let zt=Wt.map($t=>$t.matrixWorld.elements.slice());return v({...P(),[O]:1},0,0),u.m.root.updateMatrixWorld(!0),Wt.filter(($t,Ct)=>I($t)&&$t.matrixWorld.elements.reduce((le,Yt,ce)=>le+Math.abs(Yt-zt[Ct][ce]),0)>.05)}function $(){let O=`${t.mode} ${t.part} ${E()}`,{t:Wt,spin:zt}=u,$t=[];if(u.kept[O])return u.kept[O];for(let Ct=0;Ct<5;Ct++)u.t=Wt+Ct,u.spin=zt+Ct*2.4,v({...P(),...t.part&&{[t.part]:1}},t.mode==="apart"?1:0,E()),u.m.root.updateMatrixWorld(!0),$t.push(...F(C().filter(I)));return u.t=Wt,u.spin=zt,v(),u.kept[O]=$t}let Z={az:60,el:10,d:12,t:new tt,zoom:1,zoomTo:1},et={az:60,el:10,d:12,t:new tt},L={x:0,y:0,w:1,h:1},ct={w:1,h:1},q=(O,Wt)=>new tt(Math.sin(O*br)*Math.cos(Wt*br),Math.sin(Wt*br),Math.cos(O*br)*Math.cos(Wt*br)),ot=[];function At(O,Wt,zt,$t,Ct,le){let Yt=O.map(ee=>[ee.dot(zt),ee.dot($t),ee.dot(Wt)]),ce=Math.tan(15*br),D=ce*L.w/ct.h/Ct,A=ce*(L.h-le)/ct.h/Ct,_t=Yt.reduce((ee,Lt)=>ee+Lt[2],0)/Yt.length,kt=0,Pt=0,Qt=0;for(let ee=0;ee<6;ee++){let Lt=1e9,It=-1e9,te=1e9,de=-1e9;Qt=0;for(let[K,U,B]of Yt)Qt=Math.max(Qt,Math.abs(K-kt)/D+B-_t,Math.abs(U-Pt)/A+B-_t);for(let[K,U,B]of Yt){let j=Qt-(B-_t);Lt=Math.min(Lt,(K-kt)/j),It=Math.max(It,(K-kt)/j),te=Math.min(te,(U-Pt)/j),de=Math.max(de,(U-Pt)/j)}kt+=(Lt+It)/2*Qt,Pt+=(te+de)/2*Qt}return Pt+=le*ce*Qt/ct.h,{d:Qt,t:new tt().addScaledVector(zt,kt).addScaledVector($t,Pt).addScaledVector(Wt,_t)}}function wt(O,Wt){if(!u)return;if(!Wt){let Yt=t.mode==="part"?u.def.parts[t.part].view:t.mode==="apart"?u.def.apart:u.def.home;et.az=Yt[0],et.el=Yt[1],ot=$()}let zt=q(et.az,et.el),$t=new tt(0,1,0).cross(zt).normalize(),Ct=zt.clone().cross($t),le=At(ot,zt,$t,Ct,1.07,t.mode==="apart"?32:0);for(et.t.copy(le.t),et.d=le.d;et.az-Z.az>180;)Z.az+=360;for(;et.az-Z.az<-180;)Z.az-=360;Wt||(Z.zoomTo=1),O&&(Object.assign(Z,{az:et.az,el:et.el,d:et.d,zoom:1}),Z.t.copy(et.t)),Se()}function re(){let O=e.getBoundingClientRect();ct.w=Math.max(1,O.width),ct.h=Math.max(1,O.height);let Wt=getComputedStyle(e),zt=ce=>parseFloat(Wt.getPropertyValue(ce))||0,$t=zt("--l"),Ct=zt("--r"),le=zt("--t"),Yt=zt("--b")||ct.h*zt("--bf");L.w=ct.w-$t-Ct,L.h=ct.h-le-Yt,L.x=$t+L.w/2,L.y=le+L.h/2,u&&(u.st.resize(ct.w,ct.h,Math.min(devicePixelRatio||1,d[f].pr)),wt(!pe))}let dt={};function Gt(){s.textContent="",dt={},u.order.forEach((O,Wt)=>{let zt=i[u.id].parts[O].name,$t=js("button","itm-dot",String(Wt+1));$t.type="button",$t.setAttribute("aria-label",zt),$t.dataset.name=zt,$t.tabIndex=-1,$t.onclick=()=>Kt(O),s.append($t),dt[O]=$t})}function Zt(){let O=t.mode==="apart"&&u.ex>.55;if(s.classList.toggle("on",O),!O)return;let Wt=[];for(let zt of u.order){let $t=u.m.anchors[u.def.parts[zt].dot];$t.obj.updateWorldMatrix(!0,!1);let Ct=u.st.project($t.obj.localToWorld(S.copy($t.at)))||[-99,-99],le=[Ct[0],Ct[1]];for(let Yt=0;Yt<6;Yt++){let ce=Wt.find(D=>Math.hypot(D[0]-le[0],D[1]-le[1])<33);if(!ce)break;le[0]=ce[0]+(le[0]>=ce[0]?34:-34)}Wt.push(le),dt[zt].style.transform=`translate(${le[0]}px,${le[1]}px)`}}for(let O in i){let Wt=js("button","",i[O].name);Wt.type="button",Wt.dataset.id=O,Wt.onclick=()=>oe(O),h.append(Wt)}function oe(O,Wt){if(t.dev!==O&&(t.auto=null,t.dev=O,t.part=null,t.mode="whole",t.amount=0,pe=!1,e.classList.remove("ready"),xh("button",h).forEach(zt=>zt.setAttribute("aria-pressed",zt.dataset.id===O)),requestAnimationFrame(()=>requestAnimationFrame(()=>{if(t.dev!==O)return;x(O),r.textContent="";let zt=js("ol");r.append(zt),u.order.forEach(($t,Ct)=>{let le=js("li"),Yt=js("button");Yt.type="button",Yt.append(js("i","",String(Ct+1)),js("span","",i[O].parts[$t].name)),Yt.dataset.p=$t,Yt.onclick=()=>Kt($t),le.append(Yt),zt.append(le)}),Gt(),at(),re(),wt(!0)})),!Wt))try{history.replaceState(null,"","#"+O)}catch{}}function Kt(O){t.auto=null,t.part=O,t.mode="part",at(),wt()}function Ht(){t.auto=null,t.part=null,t.mode="whole",t.amount=0,at(),wt()}function St(O){let Wt=t.mode;t.part=null,t.amount=O,t.mode=O>.004?"apart":"whole",at(),Wt!==t.mode?wt():Se()}function at(){if(!u)return;let O=i[t.dev],Wt=u.order.indexOf(t.part);xh("button",r).forEach(zt=>{let $t=zt.dataset.p===t.part;zt.setAttribute("aria-current",$t),$t&&zt.closest("ol").scrollTo({left:zt.offsetLeft-40,behavior:"smooth"})}),o.textContent="";for(let zt of(t.part?O.parts[t.part].node:O.intro).childNodes)o.append(zt.cloneNode(!0));o.scrollTop=0,ui(".itm-count",e).textContent=t.part?`${Wt+1} of ${u.order.length}`:`${u.order.length} parts`,ui(".itm-prev",e).disabled=!t.part,ui(".itm-next",e).textContent=t.part?Wt===u.order.length-1?"Put it together":"Next":"Start with part 1",c.textContent=t.mode==="whole"?"Take it apart":"Put it together",t.mode!=="part"&&(a.value=Math.round(t.amount*100)),l.textContent=t.run?"Pause":"Run it",l.setAttribute("aria-pressed",t.run),Se()}let Mt=O=>{let Wt=u.order.indexOf(t.part)+O;Wt>=u.order.length||Wt<0?Ht():Kt(u.order[Wt])};ui(".itm-prev",e).onclick=()=>Mt(-1),ui(".itm-next",e).onclick=()=>Mt(1),c.onclick=()=>{if(t.mode!=="whole")return Ht();t.auto={from:performance.now(),ms:_h.matches?1:2600},St(.02)},a.oninput=()=>{t.auto=null,St(a.value/100)},l.onclick=()=>{t.run=!t.run,at()};function Ft(O){let Wt=new Map,zt=0,$t=0;O.addEventListener("pointerdown",le=>{O.setPointerCapture(le.pointerId),Wt.set(le.pointerId,[le.clientX,le.clientY]),zt=0,$t=0}),O.addEventListener("pointermove",le=>{let Yt=Wt.get(le.pointerId);if(!Yt)return;let ce=le.clientX-Yt[0],D=le.clientY-Yt[1];if(Wt.set(le.pointerId,[le.clientX,le.clientY]),zt+=Math.abs(ce)+Math.abs(D),Wt.size===2){let[A,_t]=[...Wt.values()],kt=Math.hypot(A[0]-_t[0],A[1]-_t[1]);$t&&Tt($t/kt),$t=kt,zt=99;return}et.az-=ce*.35,Z.az-=ce*.35,et.el=Vr(et.el+D*.25,-4,75),Z.el=et.el,wt(!1,!0)});let Ct=le=>{Wt.delete(le.pointerId)&&($t=0,le.type==="pointerup"&&zt<6&&Rt(le))};O.addEventListener("pointerup",Ct),O.addEventListener("pointercancel",Ct),O.addEventListener("wheel",le=>{le.preventDefault(),Tt(Math.exp(Vr(le.deltaY,-60,60)*.004))},{passive:!1})}let mt=new Ta;function Rt(O){let Wt=u.canvas.getBoundingClientRect();mt.setFromCamera(new jt((O.clientX-Wt.left)/Wt.width*2-1,1-(O.clientY-Wt.top)/Wt.height*2),u.st.camera);let zt=mt.intersectObject(u.m.root,!0).find(Ct=>I(Ct.object));if(!zt)return;u.moved??=u.order.map(Ct=>[Ct,new Set(N(Ct))]),v();let $t=u.moved.filter(([,Ct])=>Ct.has(zt.object)).sort((Ct,le)=>Ct[1].size-le[1].size)[0];$t&&Kt($t[0])}let Tt=O=>{Z.zoomTo=Vr(Z.zoomTo*O,.45,1.7),Se()};e.addEventListener("keydown",O=>{O.key==="Escape"&&Ht()});let Vt=0,Dt=!1,ae=0,pe=!1;function Se(){ae=0,!Dt&&!document.hidden&&(Dt=!0,Vt=performance.now(),requestAnimationFrame(we))}document.addEventListener("visibilitychange",Se);function we(O){if(!u||u.id!==t.dev){Dt=!1;return}let Wt=O-Vt,zt=Vr(Wt/1e3,0,.05);Vt=O;let $t=!1;if(t.auto){let ce=(O-t.auto.from)/t.auto.ms;t.amount=Vr(ce,.02,1),a.value=Math.round(t.amount*100),ce>=1&&(t.auto=null),$t=!0}let Ct=(ce,D,A)=>Math.abs(D-ce)<.001?D:($t=!0,_h.matches?D:ce+(D-ce)*(1-Math.exp(-zt*A))),le=0;for(let ce of u.order)u.open[ce]=Ct(u.open[ce],M(ce),3.4),le=Math.max(le,u.open[ce]);u.ex=Ct(u.ex,_(),5),u.beat=Ct(u.beat,E(),4),le=Math.max(le,u.ex),t.run&&(u.t+=zt,u.spin+=zt*(1+3*le),u.spinA+=zt*(1+5*(u.open.abdomen||0)),$t=!0),v();let Yt=_h.matches?1:1-Math.exp(-zt*3.6);if(Z.az+=(et.az-Z.az)*Yt,Z.el+=(et.el-Z.el)*Yt,Z.d+=(et.d-Z.d)*Yt,Z.t.lerp(et.t,Yt),Z.zoom+=(Z.zoomTo-Z.zoom)*Yt,Math.abs(et.az-Z.az)+Math.abs(et.d-Z.d)+Z.t.distanceTo(et.t)+Math.abs(Z.zoomTo-Z.zoom)>.004&&($t=!0),u.st.frame({tx:Z.t.x,ty:Z.t.y,tz:Z.t.z,az:Z.az*br,el:Z.el*br,d:Z.d*Z.zoom,sx:L.x-ct.w/2,sy:L.y-ct.h/2},{guides:0}),Zt(),pe||(pe=!0,e.classList.add("ready"),m=[]),m.push(Wt),m.length>45){let ce=m.slice(10).sort((D,A)=>D-A)[17];m=[],ce>45&&f<d.length-1&&(f++,y(),u.st.resize(ct.w,ct.h,Math.min(devicePixelRatio||1,d[f].pr)))}ae=$t?0:ae+1,Dt=ae<8&&!document.hidden,Dt&&requestAnimationFrame(we)}addEventListener("resize",re),new ResizeObserver(re).observe(e);let De=location.hash.slice(1);oe(i[De]?De:Object.keys(i)[0],!0),addEventListener("hashchange",()=>{let O=location.hash.slice(1);i[O]&&oe(O,!0)}),window.__rob={S:t,cam:Z,to:et,view:L,size:ct,get R(){return u},get level(){return f},pick:Kt,whole:Ht,apart:St,choose:oe,seen:I,meshes:C}}
