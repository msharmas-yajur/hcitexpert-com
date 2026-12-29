/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yc=0,No=1,Mc=2;var _i=1,Sc=2,qi=3,ri=0,He=1,Rn=2,xi=0,Yi=1,Fo=2,Uo=3,Oo=4,bc=5;var vi=100,wc=101,Tc=102,Ac=103,Ec=104,Cc=200,Rc=201,Ic=202,Pc=203,Bo=204,zo=205,Lc=206,Dc=207,Nc=208,Fc=209,Uc=210,Oc=211,Bc=212,zc=213,kc=214,br=0,wr=1,Tr=2,Bi=3,Ar=4,Er=5,Cr=6,Rr=7,ko=0,Vc=1,Gc=2,In=0,Vo=1,Go=2,Ho=3,Wo=4,Xo=5,qo=6,Ps=7;var Yo=300,Wn=301,ai=302,Ls=303,Ds=304,Ir=1e3,bn=1001,Pr=1002,we=1003,na=1004;var Zo=1005;var ke=1006,Hc=1007;var yi=1008;var Ye=1009,$o=1010,Jo=1011,Zi=1012,ia=1013,_n=1014,tn=1015,xn=1016,sa=1017,ra=1018,Mi=1020,Ko=35902,Qo=35899,jo=1021,tl=1022,vn=1023,Tn=1026,Pn=1027,aa=1028,oa=1029,oi=1030,la=1031;var ca=1033,Ns=33776,Fs=33777,Us=33778,Os=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,_a=37488,xa=37489,Bs=37490,va=37491,ya=37808,Ma=37809,Sa=37810,ba=37811,wa=37812,Ta=37813,Aa=37814,Ea=37815,Ca=37816,Ra=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Na=36492,Fa=36494,Ua=36495,Oa=36283,Ba=36284,zs=36285,za=36286;var rs=2300,Lr=2301,Mr=2302,Eo=2303,Co=2400,Ro=2401,Io=2402;var Wc=3200;var ka=0,Xc=1,Xn="",Be="srgb",as="srgb-linear",os="linear",fe="srgb";var Sr=7680;var qc=519,Yc=512,Zc=513,$c=514,el=515,Jc=516,Kc=517,nl=518,il=519,Qc=35044,sl=35048;var rl="300 es",rn=2e3,zi=2001;function ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var lu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lu.Float16Array=Float16Array);function cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jc(){let i=ls("canvas");return i.style.display="block",i}var Wl={},ki=null;function al(...i){let t="THREE."+i.shift();ki?ki("log",t,...i):console.log(t,...i)}function th(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=th(i);let t="THREE."+i.shift();if(ki)ki("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=th(i);let t="THREE."+i.shift();if(ki)ki("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wn(...i){let t=i.join(" ");t in Wl||(Wl[t]=!0,jt(...i))}function eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nh={[br]:br,[Tr]:Cr,[Ar]:Ar,[Bi]:Er,[wr]:wr,[Cr]:Tr,[Rr]:Rr,[Er]:Bi},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,Dr=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function hu(i,t){return(i%t+t)%t}function to(i,t,e){return(1-e)*i+e*t}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fl=class fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fl.prototype.isVector2=!0;var ie=fl,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],u=r[a+2],y=r[a+3];if(p!==y||l!==f||h!==m||c!==u){let g=l*f+h*m+c*u+p*y;g<0&&(f=-f,m=-m,u=-u,y=-y,g=-g);let d=1-o;if(g<.9995){let v=Math.acos(g),L=Math.sin(v);d=Math.sin(d*v)/L,o=Math.sin(o*v)/L,l=l*d+f*o,h=h*d+m*o,c=c*d+u*o,p=p*d+y*o}else{l=l*d+f*o,h=h*d+m*o,c=c*d+u*o,p=p*d+y*o;let v=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=v,h*=v,c*=v,p*=v}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],p=r[a],f=r[a+1],m=r[a+2],u=r[a+3];return t[e]=o*u+c*p+l*m-h*f,t[e+1]=l*u+c*f+h*p-o*m,t[e+2]=h*u+c*m+o*f-l*p,t[e+3]=c*u-o*p-l*f-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=f*c*p+h*m*u,this._y=h*m*p-f*c*u,this._z=h*c*u+f*m*p,this._w=h*c*p-f*m*u;break;case"YXZ":this._x=f*c*p+h*m*u,this._y=h*m*p-f*c*u,this._z=h*c*u-f*m*p,this._w=h*c*p+f*m*u;break;case"ZXY":this._x=f*c*p-h*m*u,this._y=h*m*p+f*c*u,this._z=h*c*u+f*m*p,this._w=h*c*p-f*m*u;break;case"ZYX":this._x=f*c*p-h*m*u,this._y=h*m*p+f*c*u,this._z=h*c*u-f*m*p,this._w=h*c*p+f*m*u;break;case"YZX":this._x=f*c*p+h*m*u,this._y=h*m*p+f*c*u,this._z=h*c*u-f*m*p,this._w=h*c*p-f*m*u;break;case"XZY":this._x=f*c*p-h*m*u,this._y=h*m*p-f*c*u,this._z=h*c*u+f*m*p,this._w=h*c*p+f*m*u;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],p=e[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(c-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pl=class pl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*h+a*p-o*c,this.y=n+l*c+o*h-r*p,this.z=s+l*p+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;var J=pl,eo=new J,Xl=new Ve,ml=class ml{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],p=n[7],f=n[2],m=n[5],u=n[8],y=s[0],g=s[3],d=s[6],v=s[1],L=s[4],w=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*g+o*L+l*T,r[6]=a*d+o*w+l*_,r[1]=h*y+c*v+p*E,r[4]=h*g+c*L+p*T,r[7]=h*d+c*w+p*_,r[2]=f*y+m*v+u*E,r[5]=f*g+m*L+u*T,r[8]=f*d+m*w+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=c*a-o*h,f=o*l-c*r,m=h*r-a*l,u=e*p+n*f+s*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return t[0]=p*y,t[1]=(s*h-c*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(c*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-h*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(t,e)),this}rotate(t){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-t)),this}translate(t,e){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;var ee=ml,no=new ee,ql=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:os,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var le=fu();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bi,Nr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bi===void 0&&(bi=ls("canvas")),bi.width=t.width,bi.height=t.height;let s=bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pu=0,Vi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(io(s[a].image)):r.push(io(s[a]))}else r=io(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var mu=0,so=new J,Ge=class i extends An{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=ke,a=yi,o=vn,l=Ye,h=i.DEFAULT_ANISOTROPY,c=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=ks(),this.name="",this.source=new Vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Yo;Ge.DEFAULT_ANISOTROPY=1;var gl=class gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],p=l[8],f=l[1],m=l[5],u=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(p-y)<.01&&Math.abs(u-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+y)<.1&&Math.abs(u+g)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(h+1)/2,w=(m+1)/2,E=(d+1)/2,T=(c+f)/4,_=(p+y)/4,A=(u+g)/4;return L>w&&L>E?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=T/n,r=_/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-u)*(g-u)+(p-y)*(p-y)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-u)/v,this.y=(p-y)/v,this.z=(f-c)/v,this.w=Math.acos((h+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;var ve=gl,Fr=class extends An{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Fr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cs=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ur=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ea=class ea{constructor(t,e,n,s,r,a,o,l,h,c,p,f,m,u,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,p,f,m,u,y,g)}set(t,e,n,s,r,a,o,l,h,c,p,f,m,u,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=p,d[14]=f,d[3]=m,d[7]=u,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ea().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*c,m=a*p,u=o*c,y=o*p;e[0]=l*c,e[4]=-l*p,e[8]=h,e[1]=m+u*h,e[5]=f-y*h,e[9]=-o*l,e[2]=y-f*h,e[6]=u+m*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,m=l*p,u=h*c,y=h*p;e[0]=f+y*o,e[4]=u*o-m,e[8]=a*h,e[1]=a*p,e[5]=a*c,e[9]=-o,e[2]=m*o-u,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,m=l*p,u=h*c,y=h*p;e[0]=f-y*o,e[4]=-a*p,e[8]=u+m*o,e[1]=m+u*o,e[5]=a*c,e[9]=y-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,m=a*p,u=o*c,y=o*p;e[0]=l*c,e[4]=u*h-m,e[8]=f*h+y,e[1]=l*p,e[5]=y*h+f,e[9]=m*h-u,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*h,u=o*l,y=o*h;e[0]=l*c,e[4]=y-f*p,e[8]=u*p+m,e[1]=p,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=m*p+u,e[10]=f-y*p}else if(t.order==="XZY"){let f=a*l,m=a*h,u=o*l,y=o*h;e[0]=l*c,e[4]=-p,e[8]=h*c,e[1]=f*p+y,e[5]=a*c,e[9]=m*p-u,e[2]=u*p-m,e[6]=o*c,e[10]=y*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gu,t,_u)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Zn.crossVectors(n,Je),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Zn.crossVectors(n,Je)),Zn.normalize(),$s.crossVectors(Je,Zn),s[0]=Zn.x,s[4]=$s.x,s[8]=Je.x,s[1]=Zn.y,s[5]=$s.y,s[9]=Je.y,s[2]=Zn.z,s[6]=$s.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],p=n[5],f=n[9],m=n[13],u=n[2],y=n[6],g=n[10],d=n[14],v=n[3],L=n[7],w=n[11],E=n[15],T=s[0],_=s[4],A=s[8],U=s[12],D=s[1],G=s[5],V=s[9],R=s[13],Y=s[2],nt=s[6],ot=s[10],K=s[14],at=s[3],it=s[7],pt=s[11],Ct=s[15];return r[0]=a*T+o*D+l*Y+h*at,r[4]=a*_+o*G+l*nt+h*it,r[8]=a*A+o*V+l*ot+h*pt,r[12]=a*U+o*R+l*K+h*Ct,r[1]=c*T+p*D+f*Y+m*at,r[5]=c*_+p*G+f*nt+m*it,r[9]=c*A+p*V+f*ot+m*pt,r[13]=c*U+p*R+f*K+m*Ct,r[2]=u*T+y*D+g*Y+d*at,r[6]=u*_+y*G+g*nt+d*it,r[10]=u*A+y*V+g*ot+d*pt,r[14]=u*U+y*R+g*K+d*Ct,r[3]=v*T+L*D+w*Y+E*at,r[7]=v*_+L*G+w*nt+E*it,r[11]=v*A+L*V+w*ot+E*pt,r[15]=v*U+L*R+w*K+E*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],p=t[6],f=t[10],m=t[14],u=t[3],y=t[7],g=t[11],d=t[15],v=l*m-h*f,L=o*m-h*p,w=o*f-l*p,E=a*m-h*c,T=a*f-l*c,_=a*p-o*c;return e*(y*v-g*L+d*w)-n*(u*v-g*E+d*T)+s*(u*L-y*E+d*_)-r*(u*w-y*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],f=t[10],m=t[11],u=t[12],y=t[13],g=t[14],d=t[15],v=e*o-n*a,L=e*l-s*a,w=e*h-r*a,E=n*l-s*o,T=n*h-r*o,_=s*h-r*l,A=c*y-p*u,U=c*g-f*u,D=c*d-m*u,G=p*g-f*y,V=p*d-m*y,R=f*d-m*g,Y=v*R-L*V+w*G+E*D-T*U+_*A;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/Y;return t[0]=(o*R-l*V+h*G)*nt,t[1]=(s*V-n*R-r*G)*nt,t[2]=(y*_-g*T+d*E)*nt,t[3]=(f*T-p*_-m*E)*nt,t[4]=(l*D-a*R-h*U)*nt,t[5]=(e*R-s*D+r*U)*nt,t[6]=(g*w-u*_-d*L)*nt,t[7]=(c*_-f*w+m*L)*nt,t[8]=(a*V-o*D+h*A)*nt,t[9]=(n*D-e*V-r*A)*nt,t[10]=(u*T-y*w+d*v)*nt,t[11]=(p*w-c*T-m*v)*nt,t[12]=(o*U-a*G-l*A)*nt,t[13]=(e*G-n*U+s*A)*nt,t[14]=(y*L-u*E-g*v)*nt,t[15]=(c*E-p*L+f*v)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,p=o+o,f=r*h,m=r*c,u=r*p,y=a*c,g=a*p,d=o*p,v=l*h,L=l*c,w=l*p,E=n.x,T=n.y,_=n.z;return s[0]=(1-(y+d))*E,s[1]=(m+w)*E,s[2]=(u-L)*E,s[3]=0,s[4]=(m-w)*T,s[5]=(1-(f+d))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(u+L)*_,s[9]=(g-v)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),l=wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let h=1/a,c=1/o,p=1/l;return cn.elements[0]*=h,cn.elements[1]*=h,cn.elements[2]*=h,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=p,cn.elements[9]*=p,cn.elements[10]*=p,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=rn,l=!1){let h=this.elements,c=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),u,y;if(l)u=r/(a-r),y=a*r/(a-r);else if(o===rn)u=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===zi)u=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=rn,l=!1){let h=this.elements,c=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),u,y;if(l)u=1/(a-r),y=a/(a-r);else if(o===rn)u=-2/(a-r),y=-(a+r)/(a-r);else if(o===zi)u=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=u,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ea.prototype.isMatrix4=!0;var pe=ea,wi=new J,cn=new pe,gu=new J(0,0,0),_u=new J(1,1,1),Zn=new J,$s=new J,Je=new J,Zl=new pe,$l=new Ve,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xu=0,Jl=new J,Ti=new Ve,Nn=new pe,Js=new J,ji=new J,vu=new J,yu=new Ve,Kl=new J(1,0,0),Ql=new J(0,1,0),jl=new J(0,0,1),tc={type:"added"},Mu={type:"removed"},Ai={type:"childadded",child:null},ro={type:"childremoved",child:null},ao=!0,oo=!0,qe=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new gn,n=new Ve,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ee}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ji,Js,this.up):Nn.lookAt(Js,ji,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mu),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),p=a(t.shapes),f=a(t.skeletons),m=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo=t}};qe.DEFAULT_UP=new J(0,1,0);var pn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Su={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),d=this._getHandJoint(h,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],f=c.position.distanceTo(p.position),m=.02,u=.005;h.inputState.pinching&&f>m+u?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=m-u&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},di={h:0,s:0,l:0};function lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=hu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lo(a,r,t+1/3),this.g=lo(a,r,t),this.b=lo(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace(Fe.copy(this),t),Math.round(ae(Fe.r*255,0,255))*65536+Math.round(ae(Fe.g*255,0,255))*256+Math.round(ae(Fe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=c<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Be){le.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(di),hn.s===0&&(hn.h=di.h),di.s===0&&(di.h=hn.h);let n=to(hn.h,di.h,e),s=to(hn.s,di.s,e),r=to(hn.l,di.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new ne;ne.NAMES=ih;var us=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},un=new J,Fn=new J,co=new J,Un=new J,Ei=new J,Ci=new J,ec=new J,ho=new J,uo=new J,fo=new J,po=new ve,mo=new ve,go=new ve,ds=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Fn.subVectors(n,e),co.subVectors(t,e);let a=un.dot(un),o=un.dot(Fn),l=un.dot(co),h=Fn.dot(Fn),c=Fn.dot(co),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(h*l-o*c)*f,u=(a*c-o*l)*f;return r.set(1-m-u,u,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Fn.subVectors(t,e),un.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ei.subVectors(s,n),Ci.subVectors(r,n),ho.subVectors(t,n);let l=Ei.dot(ho),h=Ci.dot(ho);if(l<=0&&h<=0)return e.copy(n);uo.subVectors(t,s);let c=Ei.dot(uo),p=Ci.dot(uo);if(c>=0&&p<=c)return e.copy(s);let f=l*p-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(Ei,a);fo.subVectors(t,r);let m=Ei.dot(fo),u=Ci.dot(fo);if(u>=0&&m<=u)return e.copy(r);let y=m*h-l*u;if(y<=0&&h>=0&&u<=0)return o=h/(h-u),e.copy(n).addScaledVector(Ci,o);let g=c*u-m*p;if(g<=0&&p-c>=0&&m-u>=0)return ec.subVectors(r,s),o=(p-c)/(p-c+(m-u)),e.copy(s).addScaledVector(ec,o);let d=1/(g+y+f);return a=y*d,o=f*d,e.copy(n).addScaledVector(Ei,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ts),Qs.subVectors(this.max,ts),Ri.subVectors(t.a,ts),Ii.subVectors(t.b,ts),Pi.subVectors(t.c,ts),!_o(bu,Ri,Ii,Pi,Qs)))return!1;$n.subVectors(Ii,Ri),Jn.subVectors(Pi,Ii),fi.subVectors(Ri,Pi);let e=[0,-$n.z,$n.y,0,-Jn.z,Jn.y,0,-fi.z,fi.y,$n.z,0,-$n.x,Jn.z,0,-Jn.x,fi.z,0,-fi.x,-$n.y,$n.x,0,-Jn.y,Jn.x,0,-fi.y,fi.x,0];return _o(e,Ri,Ii,Pi,Qs)?(js.crossVectors($n,Jn),e=[js.x,js.y,js.z],_o(e,Ri,Ii,Pi,Qs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new J,new J,new J,new J,new J,new J,new J,new J],dn=new J,Ks=new En,Ri=new J,Ii=new J,Pi=new J,$n=new J,Jn=new J,fi=new J,ts=new J,Qs=new J,js=new J,pi=new J,bu=[1,0,0,0,1,0,0,0,1];function _o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),h=e.dot(pi),c=n.dot(pi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ae=new J,tr=new ie,wu=0,mn=class extends An{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):du(t,this.array)}};var fs=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tu=new En,es=new J,xo=new J,Qn=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);let e=es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(xo)),this.expandByPoint(es.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Au=0,sn=new pe,vo=new qe,Li=new J,Ke=new En,ns=new En,Mn=new J,er=new J,nr=new J,an=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?ps:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,Ke.min),nr.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(er.addVectors(Ke.min,ns.min),nr.addVectors(Ke.max,ns.max),Ke.expandByPoint(er),Ke.expandByPoint(nr)):(Ke.expandByPoint(ns.min),Ke.expandByPoint(ns.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Mn.fromBufferAttribute(o,h),l&&(Li.fromBufferAttribute(t,h),Mn.add(Li)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new J,l[U]=new J;let c=new J,p=new J,f=new J,m=new ie,u=new ie,y=new ie,g=new J,d=new J;function v(U,D,G){h[U]=h[D]=h[G]=1,c.fromBufferAttribute(n,U),p.fromBufferAttribute(n,D),f.fromBufferAttribute(n,G),m.fromBufferAttribute(r,U),u.fromBufferAttribute(r,D),y.fromBufferAttribute(r,G),p.sub(c),f.sub(c),u.sub(m),y.sub(m);let V=1/(u.x*y.y-y.x*u.y);isFinite(V)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(f,-u.y).multiplyScalar(V),d.copy(f).multiplyScalar(u.x).addScaledVector(p,-y.x).multiplyScalar(V),o[U].add(g),o[D].add(g),o[G].add(g),l[U].add(d),l[D].add(d),l[G].add(d))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let U=0,D=L.length;U<D;++U){let G=L[U],V=G.start,R=G.count;for(let Y=V,nt=Math.min(t.count,V+R);Y<nt;Y+=3)v(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let w=new J,E=new J,T=new J,_=new J;function A(U){T.fromBufferAttribute(s,U),_.copy(T);let D=o[U];w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),E.crossVectors(_,D);let V=E.dot(l[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,V)}for(let U=0,D=n.count;U<D;++U)h[U]&&A(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,h=new J,c=new J,p=new J;if(t)for(let f=0,m=t.count;f<m;f+=3){let u=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,p=o.normalized,f=new h.constructor(l.length*c),m=0,u=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*c;for(let d=0;d<c;d++)f[u++]=h[m++]}return new mn(f,c,p)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,p=h.length;c<p;c++){let f=h[c],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,f=h.length;p<f;p++){let m=h[p];c.push(m.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],p=r[h];for(let f=0,m=p.length;f<m;f++)c.push(p[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yo=new J,Eu=new J,Cu=new ee,fn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yo.subVectors(n,e).cross(Eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cu.getNormalMatrix(t),s=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ru=0,jn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Yi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new J,Mo=new J,ir=new J,sr=new J,Or=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(Mo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=sr.dot(this.direction),l=-sr.dot(ir),h=sr.lengthSq(),c=Math.abs(1-a*a),p,f,m,u;if(c>0)if(p=a*l-o,f=a*o-l,u=r*c,p>=0)if(f>=-u)if(f<=u){let y=1/c;p*=y,f*=y,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+h}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+h;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+h;else f<=-u?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+h):f<=u?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+h):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+h);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Mo).addScaledVector(ir,f),m}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,p=t.x-a.x,f=t.y-a.y,m=t.z-a.z,u=e.x-a.x,y=e.y-a.y,g=e.z-a.z,d=n.x-a.x,v=n.y-a.y,L=n.z-a.z,w=Math.abs(l),E=Math.abs(h),T=Math.abs(c),_,A,U,D,G,V,R,Y,nt,ot,K,at;if(w>=E&&w>=T?(U=l,V=p,nt=u,at=d,l>=0?(_=h,A=c,D=f,G=m,R=y,Y=g,ot=v,K=L):(_=c,A=h,D=m,G=f,R=g,Y=y,ot=L,K=v)):E>=T?(U=h,V=f,nt=y,at=v,h>=0?(_=c,A=l,D=m,G=p,R=g,Y=u,ot=L,K=d):(_=l,A=c,D=p,G=m,R=u,Y=g,ot=d,K=L)):(U=c,V=m,nt=g,at=L,c>=0?(_=l,A=h,D=p,G=f,R=u,Y=y,ot=d,K=v):(_=h,A=l,D=f,G=p,R=y,Y=u,ot=v,K=d)),U===0)return null;let it=_/U,pt=A/U,Ct=1/U,Nt=D-it*V,Jt=G-pt*V,I=R-it*nt,O=Y-pt*nt,F=ot-it*at,b=K-pt*at,N=F*O-b*I,k=Nt*b-Jt*F,z=I*Jt-O*Nt;if(s){if(N<0||k<0||z<0)return null}else if((N<0||k<0||z<0)&&(N>0||k>0||z>0))return null;let Z=N+k+z;if(Z===0)return null;let lt=Ct*(N*V+k*nt+z*at);return(Z>0?lt<0:lt>0)?null:this.at(lt/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nc=new pe,mi=new Or,rr=new Qn,ic=new J,ar=new J,or=new J,lr=new J,sc=new J,rc=new J,ac=new J,cr=new ie,hr=new ie,ur=new ie,So=new ve,dr=new ve,oc=new J,fr=new J,Pe=class extends qe{constructor(t=new an,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){dr.setScalar(0);for(let h=0,c=a.length;h<c;h++){let p=l[h];p!==0&&(So.fromBufferAttribute(a[h],e),o?dr.addScaledVector(So,p):dr.addScaledVector(So.sub(n),p))}n.add(dr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(rr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(rr,ic)===null||mi.origin.distanceToSquared(ic)>(t.far-t.near)**2))&&(nc.copy(r).invert(),mi.copy(t.ray).applyMatrix4(nc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,y=f.length;u<y;u++){let g=f[u],d=a[g.materialIndex],v=Math.max(g.start,m.start),L=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let w=v,E=L;w<E;w+=3){let T=o.getX(w),_=o.getX(w+1),A=o.getX(w+2);s=pr(this,d,t,n,h,c,p,T,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=u,d=y;g<d;g+=3){let v=o.getX(g),L=o.getX(g+1),w=o.getX(g+2);s=pr(this,a,t,n,h,c,p,v,L,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,y=f.length;u<y;u++){let g=f[u],d=a[g.materialIndex],v=Math.max(g.start,m.start),L=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let w=v,E=L;w<E;w+=3){let T=w,_=w+1,A=w+2;s=pr(this,d,t,n,h,c,p,T,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=u,d=y;g<d;g+=3){let v=g,L=g+1,w=g+2;s=pr(this,a,t,n,h,c,p,v,L,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Iu(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;fr.copy(o),fr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fr);return h<e.near||h>e.far?null:{distance:h,point:fr.clone(),object:i}}function pr(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,ar),i.getVertexAttribute("position",l,or),i.getVertexAttribute("position",h,lr);let c=Iu(i,t,e,n,ar,or,lr,oc);if(c){let p=new J;ds.getBarycoord(oc,ar,or,lr,p),s&&(i.getVertexAttribute("uv",o,cr),i.getVertexAttribute("uv",l,hr),i.getVertexAttribute("uv",h,ur),c.uv=new ie().addScaledVector(cr,p.x).addScaledVector(hr,p.y).addScaledVector(ur,p.z)),r&&(i.getVertexAttribute("uv1",o,cr),i.getVertexAttribute("uv1",l,hr),i.getVertexAttribute("uv1",h,ur),c.uv1=new ie().addScaledVector(cr,p.x).addScaledVector(hr,p.y).addScaledVector(ur,p.z)),a&&(i.getVertexAttribute("normal",o,sc),i.getVertexAttribute("normal",l,rc),i.getVertexAttribute("normal",h,ac),c.normal=new J().addScaledVector(sc,p.x).addScaledVector(rc,p.y).addScaledVector(ac,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new J,materialIndex:0};ds.getNormal(ar,or,lr,f.normal),c.face=f,c.barycoord=p}return c}var ms=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,h=we,c=we,p,f){super(null,a,o,l,h,c,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Di=new pe,lc=new pe,mr=[],cc=new En,Pu=new pe,is=new Pe,ss=new Qn,Hi=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),cc.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(cc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),ss.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Di),lc.multiplyMatrices(n,Di),is.matrixWorld=lc,is.raycast(t,mr);for(let a=0,o=mr.length;a<o;a++){let l=mr[a];l.instanceId=r,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(s*this.count),s,this.count,aa,tn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gi=new Qn,Lu=new ie(.5,.5),gr=new J,ti=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],p=r[5],f=r[6],m=r[7],u=r[8],y=r[9],g=r[10],d=r[11],v=r[12],L=r[13],w=r[14],E=r[15];if(s[0].setComponents(h-a,m-c,d-u,E-v).normalize(),s[1].setComponents(h+a,m+c,d+u,E+v).normalize(),s[2].setComponents(h+o,m+p,d+y,E+L).normalize(),s[3].setComponents(h-o,m-p,d-y,E-L).normalize(),n)s[4].setComponents(l,f,g,w).normalize(),s[5].setComponents(h-l,m-f,d-g,E-w).normalize();else if(s[4].setComponents(h-l,m-f,d-g,E-w).normalize(),e===rn)s[5].setComponents(h+l,m+f,d+g,E+w).normalize();else if(e===zi)s[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=Lu.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gr.x=s.normal.x>0?t.max.x:t.min.x,gr.y=s.normal.y>0?t.max.y:t.min.y,gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hc=new pe,Br=class i{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ti),n[s].setFromProjectionMatrix(hc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _s=class extends Ge{constructor(t=[],e=Wn,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends Ge{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vn=class extends Ge{constructor(t,e,n=_n,s,r,a,o=we,l=we,h,c=Tn,p=1){if(c!==Tn&&c!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vs=class extends Vn{constructor(t,e=_n,n=Wn,s,r,a=we,o=we,l,h=Tn){let c={width:t,height:t,depth:1},p=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ys=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ei=class i extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],p=[],f=0,m=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(p,2));function u(y,g,d,v,L,w,E,T,_,A,U){let D=w/_,G=E/A,V=w/2,R=E/2,Y=T/2,nt=_+1,ot=A+1,K=0,at=0,it=new J;for(let pt=0;pt<ot;pt++){let Ct=pt*G-R;for(let Nt=0;Nt<nt;Nt++){let Jt=Nt*D-V;it[y]=Jt*v,it[g]=Ct*L,it[d]=Y,h.push(it.x,it.y,it.z),it[y]=0,it[g]=0,it[d]=T>0?1:-1,c.push(it.x,it.y,it.z),p.push(Nt/_),p.push(1-pt/A),K+=1}}for(let pt=0;pt<A;pt++)for(let Ct=0;Ct<_;Ct++){let Nt=f+Ct+nt*pt,Jt=f+Ct+nt*(pt+1),I=f+(Ct+1)+nt*(pt+1),O=f+(Ct+1)+nt*pt;l.push(Nt,Jt,O),l.push(Jt,I,O),at+=6}o.addGroup(m,at,U),m+=at,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ms=class i extends an{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=e/2,p=Math.PI/2*t,f=e,m=2*p+f,u=n*2+r,y=s+1,g=new J,d=new J;for(let v=0;v<=u;v++){let L=0,w=0,E=0,T=0;if(v<=n){let U=v/n,D=U*Math.PI/2;w=-c-t*Math.cos(D),E=t*Math.sin(D),T=-t*Math.cos(D),L=U*p}else if(v<=n+r){let U=(v-n)/r;w=-c+U*e,E=t,T=0,L=p+U*f}else{let U=(v-n-r)/n,D=U*Math.PI/2;w=c+t*Math.sin(D),E=t*Math.cos(D),T=t*Math.sin(D),L=p+f+U*p}let _=Math.max(0,Math.min(1,L/m)),A=0;v===0?A=-.5/s:v===u&&(A=.5/s);for(let U=0;U<=s;U++){let D=U/s,G=D*Math.PI*2,V=Math.sin(G),R=Math.cos(G);d.x=-E*R,d.y=w,d.z=E*V,o.push(d.x,d.y,d.z),g.set(-E*R,T,E*V),g.normalize(),l.push(g.x,g.y,g.z),h.push(D+A,_)}if(v>0){let U=(v-1)*y;for(let D=0;D<s;D++){let G=U+D,V=U+D+1,R=v*y+D,Y=v*y+D+1;a.push(G,V,R),a.push(V,Y,R)}}}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ss=class i extends an{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new J,c=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let m=n+p/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bs=class i extends an{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],f=[],m=[],u=0,y=[],g=n/2,d=0;v(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(c),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(m,2));function v(){let w=new J,E=new J,T=0,_=(e-t)/n;for(let A=0;A<=r;A++){let U=[],D=A/r,G=D*(e-t)+t;for(let V=0;V<=s;V++){let R=V/s,Y=R*l+o,nt=Math.sin(Y),ot=Math.cos(Y);E.x=G*nt,E.y=-D*n+g,E.z=G*ot,p.push(E.x,E.y,E.z),w.set(nt,_,ot).normalize(),f.push(w.x,w.y,w.z),m.push(R,1-D),U.push(u++)}y.push(U)}for(let A=0;A<s;A++)for(let U=0;U<r;U++){let D=y[U][A],G=y[U+1][A],V=y[U+1][A+1],R=y[U][A+1];(t>0||U!==0)&&(c.push(D,G,R),T+=3),(e>0||U!==r-1)&&(c.push(G,V,R),T+=3)}h.addGroup(d,T,0),d+=T}function L(w){let E=u,T=new ie,_=new J,A=0,U=w===!0?t:e,D=w===!0?1:-1;for(let V=1;V<=s;V++)p.push(0,g*D,0),f.push(0,D,0),m.push(.5,.5),u++;let G=u;for(let V=0;V<=s;V++){let Y=V/s*l+o,nt=Math.cos(Y),ot=Math.sin(Y);_.x=U*ot,_.y=g*D,_.z=U*nt,p.push(_.x,_.y,_.z),f.push(0,D,0),T.x=nt*.5+.5,T.y=ot*.5*D+.5,m.push(T.x,T.y),u++}for(let V=0;V<s;V++){let R=E+V,Y=G+V;w===!0?c.push(Y,Y+1,R):c.push(Y+1,Y,R),A+=3}h.addGroup(d,A,w===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,m=(a-c)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ie:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],o=new J,l=new pe;for(let m=0;m<=t;m++){let u=m/t;s[m]=this.getTangentAt(u,new J)}r[0]=new J,a[0]=new J;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,u))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],m*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function ll(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,p){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,m=(o-a)/c-(l-a)/(c+p)+(l-o)/p;f*=c,m*=c,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var uc=new J,dc=new J,bo=new ll,wo=new ll,To=new ll,ws=class extends zr{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(dc.subVectors(s[0],s[1]).add(s[0]),h=dc);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,u=Math.pow(h.distanceToSquared(p),m),y=Math.pow(p.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(c),m);y<1e-4&&(y=1),u<1e-4&&(u=y),g<1e-4&&(g=y),bo.initNonuniformCatmullRom(h.x,p.x,f.x,c.x,u,y,g),wo.initNonuniformCatmullRom(h.y,p.y,f.y,c.y,u,y,g),To.initNonuniformCatmullRom(h.z,p.z,f.z,c.z,u,y,g)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(h.x,p.x,f.x,c.x,this.tension),wo.initCatmullRom(h.y,p.y,f.y,c.y,this.tension),To.initCatmullRom(h.z,p.z,f.z,c.z,this.tension));return n.set(bo.calc(l),wo.calc(l),To.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Gn=class i extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,p=t/o,f=e/l,m=[],u=[],y=[],g=[];for(let d=0;d<c;d++){let v=d*f-a;for(let L=0;L<h;L++){let w=L*p-r;u.push(w,-v,0),y.push(0,0,1),g.push(L/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let L=v+h*d,w=v+h*(d+1),E=v+1+h*(d+1),T=v+1+h*d;m.push(L,w,T),m.push(w,E,T)}this.setIndex(m),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(y,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wi=class i extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],p=new J,f=new J,m=[],u=[],y=[],g=[];for(let d=0;d<=n;d++){let v=[],L=d/n,w=a+L*o,E=t*Math.cos(w),T=Math.sqrt(t*t-E*E),_=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let U=A/e,D=s+U*r;p.x=-T*Math.cos(D),p.y=E,p.z=T*Math.sin(D),u.push(p.x,p.y,p.z),f.copy(p).normalize(),y.push(f.x,f.y,f.z),g.push(U+_,1-L),v.push(h++)}c.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let L=c[d][v+1],w=c[d][v],E=c[d+1][v],T=c[d+1][v+1];(d!==0||a>0)&&m.push(L,w,T),(d!==n-1||l<Math.PI)&&m.push(w,E,T)}this.setIndex(m),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(y,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fc(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Du(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var sh={clone:Si,merge:Ue},Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kr=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vr=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gr=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ni(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _r(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hr=class extends ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Co,endingEnd:Co}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ro:r=t,o=2*e-n;break;case Io:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ro:a=t,l=2*n-e;break;case Io:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,u=(n-e)/(s-e),y=u*u,g=y*u,d=-f*g+2*f*y-f*u,v=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*u+1,L=(-1-m)*g+(1.5+m)*y+.5*u,w=m*g-m*y;for(let E=0;E!==o;++E)r[E]=d*a[c+E]+v*a[h+E]+L*a[l+E]+w*a[p+E];return r}},Wr=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),p=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*p+a[l+f]*c;return r}},Xr=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qr=class extends ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let u=(n-e)/(s-e),y=1-u;for(let g=0;g!==o;++g)r[g]=a[h+g]*y+a[l+g]*u;return r}let f=o*2,m=t-1;for(let u=0;u!==o;++u){let y=a[h+u],g=a[l+u],d=m*f+u*2,v=p[d],L=p[d+1],w=t*f+u*2,E=c[w],T=c[w+1],_=Ou(n,e,v,E,s);r[u]=rh(_,y,L,T,g)}return r}};function rh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Uu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ou(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=rh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Uu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ni(e,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ni(t.times,Array),values:Ni(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_r(t.settings)&&(n.settings={inTangents:Ni(t.settings.inTangents,Array),outTangents:Ni(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rs:e=this.InterpolantFactoryMethodDiscrete;break;case Lr:e=this.InterpolantFactoryMethodLinear;break;case Mr:e=this.InterpolantFactoryMethodSmooth;break;case Eo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return Mr;case this.InterpolantFactoryMethodBezier:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_r(this.settings)&&(pc(this.settings.inTangents,t),pc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_r(this.settings)&&(mc(this.settings.inTangents,t),mc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cu(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Qt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let u=0;u!==n;++u){let y=e[p+u];if(y!==e[f+u]||y!==e[m+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=Lr;var ii=class extends je{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=rs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="color";var Zr=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="number";var $r=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Ve.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ts=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends je{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=rs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Jr.prototype.ValueTypeName="vector";var Kr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return h.push(c,p),this},this.removeHandler=function(c){let p=h.indexOf(c);return p!==-1&&h.splice(p,2),this},this.getHandler=function(c){for(let p=0,f=h.length;p<f;p+=2){let m=h[p],u=h[p+1];if(m.global&&(m.lastIndex=0),m.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ah=new Kr,Qr=class{constructor(t){this.manager=t!==void 0?t:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Es=class extends As{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ao=new pe,gc=new J,_c=new J,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ti,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(gc),_c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_c),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ao,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===zi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xr=new J,vr=new Ve,Sn=new J,Cs=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xr,vr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,vr,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xr,vr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,vr,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Kn=new J,xc=new ie,vc=new ie,ze=class extends Cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,xc,vc),e.subVectors(vc,xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rs=class extends Cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Po=class extends jr{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Po}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fi=-90,Ui=1,Xi=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Fi,Ui,t,e);s.layers=this.layers,this.add(s);let r=new ze(Fi,Ui,t,e);r.layers=this.layers,this.add(r);let a=new ze(Fi,Ui,t,e);a.layers=this.layers,this.add(a);let o=new ze(Fi,Ui,t,e);o.layers=this.layers,this.add(o);let l=new ze(Fi,Ui,t,e);l.layers=this.layers,this.add(l);let h=new ze(Fi,Ui,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(p,f,m),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},ta=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hl="\\[\\]\\.:\\/",Bu=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",zu="[^"+hl.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",ul),Vu=/(WCOD+)?/.source.replace("WCOD",zu),Gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),Hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),Wu=new RegExp("^"+ku+Vu+Gu+Hu+"$"),Xu=["material","materials","bones","map"],yr=["__proto__","constructor","prototype"],Lo=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bu,"")}static parseTrackName(t){let e=Wu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yr.includes(n)||yr.includes(e.objectIndex)||yr.includes(s)||yr.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Lo;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j0=new Float32Array(1);var _l=class _l{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_l.prototype.isMatrix2=!0;var Do=_l;function dl(i,t,e,n){let s=qu(n);switch(e){case jo:return i*t;case aa:return i*t/s.components*s.byteLength;case oa:return i*t/s.components*s.byteLength;case oi:return i*t*2/s.components*s.byteLength;case la:return i*t*2/s.components*s.byteLength;case tl:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case ca:return i*t*4/s.components*s.byteLength;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(i,16)*Math.max(t,8)/4;case ha:case da:return Math.max(i,8)*Math.max(t,8)/2;case pa:case ma:case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case Bs:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Fa:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zs:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qu(i){switch(i){case Ye:case $o:return{byteLength:1,components:1};case Zi:case Jo:case xn:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case _n:case ia:case tn:return{byteLength:4,components:1};case Ko:case Qo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ch(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zu(i){let t=new WeakMap;function e(l,h){let c=l.array,p=l.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,c,p),l.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let p=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,p);else{f.sort(s);let m=0;for(let u=1;u<f.length;u++){let y=f[m],g=f[u];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++m,f[m]=g)}f.length=m+1;for(let u=0,y=f.length;u<y;u++){let g=f[u];i.bufferSubData(c,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var $u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ed=`#ifdef USE_AOMAP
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
#endif`,nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,id=`#ifdef USE_BATCHING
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
#endif`,sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,vd=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kd=`#ifdef USE_ANISOTROPY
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,qd=`uniform sampler2D dfgLUT;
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
}`,Yd=`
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS )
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
#endif`,hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`#ifdef USE_MORPHTARGETS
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
#endif`,df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xf=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,If=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nf=`float getShadowMask() {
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
}`,Ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform float backgroundBlurriness;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`#include <common>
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
}`,np=`#if DEPTH_PACKING == 3200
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
}`,ip=`#define DISTANCE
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
}`,sp=`#define DISTANCE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`uniform float scale;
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
}`,lp=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,fp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,gp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,xp=`#define PHONG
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
}`,vp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,Mp=`#define TOON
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
}`,Sp=`#define TOON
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
}`,bp=`uniform float size;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ap=`uniform vec3 color;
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
}`,Ep=`uniform float rotation;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:$u,alphahash_pars_fragment:Ju,alphamap_fragment:Ku,alphamap_pars_fragment:Qu,alphatest_fragment:ju,alphatest_pars_fragment:td,aomap_fragment:ed,aomap_pars_fragment:nd,batching_pars_vertex:id,batching_vertex:sd,begin_vertex:rd,beginnormal_vertex:ad,bsdfs:od,iridescence_fragment:ld,bumpmap_pars_fragment:cd,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:dd,clipping_planes_vertex:fd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:_d,common:xd,defaultnormal_vertex:vd,displacementmap_pars_vertex:yd,displacementmap_vertex:Md,emissivemap_fragment:Sd,emissivemap_pars_fragment:bd,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ad,envmap_common_pars_fragment:Ed,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:kd,envmap_vertex:Id,fog_vertex:Pd,fog_pars_vertex:Ld,fog_fragment:Dd,fog_pars_fragment:Nd,gradientmap_pars_fragment:Fd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Od,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:Zd,lights_fragment_end:$d,lightprobes_pars_fragment:Jd,logdepthbuf_fragment:Kd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:jd,logdepthbuf_vertex:tf,map_fragment:ef,map_pars_fragment:nf,map_particle_fragment:sf,map_particle_pars_fragment:rf,metalnessmap_fragment:af,metalnessmap_pars_fragment:of,morphinstance_vertex:lf,morphcolor_vertex:cf,morphnormal_vertex:hf,morphtarget_pars_vertex:uf,morphtarget_vertex:df,normal_fragment_begin:ff,normal_fragment_maps:pf,normal_pars_fragment:mf,normal_pars_vertex:gf,normal_vertex:_f,normalmap_pars_fragment:xf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:Mf,iridescence_pars_fragment:Sf,opaque_fragment:bf,packing:wf,premultiplied_alpha_fragment:Tf,project_vertex:Af,dithering_fragment:Ef,dithering_pars_fragment:Cf,roughnessmap_fragment:Rf,roughnessmap_pars_fragment:If,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:Lf,shadowmap_vertex:Df,shadowmask_pars_fragment:Nf,skinbase_vertex:Ff,skinning_pars_vertex:Uf,skinning_vertex:Of,skinnormal_vertex:Bf,specularmap_fragment:zf,specularmap_pars_fragment:kf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Gf,transmission_fragment:Hf,transmission_pars_fragment:Wf,uv_pars_fragment:Xf,uv_pars_vertex:qf,uv_vertex:Yf,worldpos_vertex:Zf,background_vert:$f,background_frag:Jf,backgroundCube_vert:Kf,backgroundCube_frag:Qf,cube_vert:jf,cube_frag:tp,depth_vert:ep,depth_frag:np,distance_vert:ip,distance_frag:sp,equirect_vert:rp,equirect_frag:ap,linedashed_vert:op,linedashed_frag:lp,meshbasic_vert:cp,meshbasic_frag:hp,meshlambert_vert:up,meshlambert_frag:dp,meshmatcap_vert:fp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:_p,meshphong_frag:xp,meshphysical_vert:vp,meshphysical_frag:yp,meshtoon_vert:Mp,meshtoon_frag:Sp,points_vert:bp,points_frag:wp,shadow_vert:Tp,shadow_frag:Ap,sprite_vert:Ep,sprite_frag:Cp},Hs=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:xi});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=ke),new Xi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xi(1,10,null),this._boxMesh=new Pe(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wn||t.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xa(i,t,e){return new Hs(i,{minFilter:yi,generateMipmaps:t,type:xn,colorSpace:as,depthBuffer:e})}function Ji(i,t,e){return new Cn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:He,blending:xi,depthTest:!1,depthWrite:!1})}function oh(i){return Ji(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lh(i){return Ji(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rp=256,ch=256,Ip=512,yl=class{constructor(t){this._cubeMapGenerator=new Wa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Va(6/r),16),Rp),o=Math.min(2*a,ch),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xa(a,!1,!1),n.texture.minFilter=ke);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Pp());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wn||t.mapping===ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Va(s),ch),Ip);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Pp(){return Ji("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Dn={basic:{uniforms:Ue([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ue([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ue([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ue([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ue([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ue([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ue([Ut.points,Ut.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ue([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ue([Ut.common,Ut.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ue([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ue([Ut.sprite,Ut.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Ue([Ut.common,Ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Ue([Ut.lights,Ut.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Dn.physical={uniforms:Ue([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ga={r:0,b:0,g:0},Lp=new pe,Rh=new ee;Rh.set(-1,0,0,0,1,0,0,0,1);function Dp(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,h,c=null,p=0,f=null,m=new WeakMap,u=null;function y(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Wn||_===ai||_===Ls||_===Ds)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=t.get(T)}return T}function g(E){let T=E.background,_=m.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(E,_));let A=E.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==A){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;u===null&&(u=new yl(i)),_.renderTarget=u.fromTexture(T,A,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function d(E){let T=!1,_=y(E);_===null?L(a,o):_&&_.isColor&&(L(_,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let _=y(T);_&&_.isCubeTexture?(h===void 0&&(h=new Pe(new ei(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Si(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Rh),h.material.toneMapped=le.getTransfer(_.colorSpace)!==fe,(c!==_||p!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,p=_.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pe(new Gn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Si(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||p!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,p=_.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function L(E,T){E.getRGB(Ga,cl(i)),e.buffers.color.setClear(Ga.r,Ga.g,Ga.b,T,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,L(a,o)},render:d,addToRenderList:v,dispose:w}}function Np(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(G,V,R,Y,nt){let ot=!1,K=p(G,Y,R,V);r!==K&&(r=K,h(r.object)),ot=m(G,Y,R,nt),ot&&u(G,Y,R,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,w(G,V,R,Y),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function h(G){return i.bindVertexArray(G)}function c(G){return i.deleteVertexArray(G)}function p(G,V,R,Y){let nt=Y.wireframe===!0,ot=n[V.id];ot===void 0&&(ot={},n[V.id]=ot);let K=G.isInstancedMesh===!0?G.id:0,at=ot[K];at===void 0&&(at={},ot[K]=at);let it=at[R.id];it===void 0&&(it={},at[R.id]=it);let pt=it[nt];return pt===void 0&&(pt=f(l()),it[nt]=pt),pt}function f(G){let V=[],R=[],Y=[];for(let nt=0;nt<e;nt++)V[nt]=0,R[nt]=0,Y[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:R,attributeDivisors:Y,object:G,attributes:{},index:null}}function m(G,V,R,Y){let nt=r.attributes,ot=V.attributes,K=0,at=R.getAttributes();for(let it in at)if(at[it].location>=0){let Ct=nt[it],Nt=ot[it];if(Nt===void 0&&(it==="instanceMatrix"&&G.instanceMatrix&&(Nt=G.instanceMatrix),it==="instanceColor"&&G.instanceColor&&(Nt=G.instanceColor)),Ct===void 0||Ct.attribute!==Nt||Nt&&Ct.data!==Nt.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function u(G,V,R,Y){let nt={},ot=V.attributes,K=0,at=R.getAttributes();for(let it in at)if(at[it].location>=0){let Ct=ot[it];Ct===void 0&&(it==="instanceMatrix"&&G.instanceMatrix&&(Ct=G.instanceMatrix),it==="instanceColor"&&G.instanceColor&&(Ct=G.instanceColor));let Nt={};Nt.attribute=Ct,Ct&&Ct.data&&(Nt.data=Ct.data),nt[it]=Nt,K++}r.attributes=nt,r.attributesNum=K,r.index=Y}function y(){let G=r.newAttributes;for(let V=0,R=G.length;V<R;V++)G[V]=0}function g(G){d(G,0)}function d(G,V){let R=r.newAttributes,Y=r.enabledAttributes,nt=r.attributeDivisors;R[G]=1,Y[G]===0&&(i.enableVertexAttribArray(G),Y[G]=1),nt[G]!==V&&(i.vertexAttribDivisor(G,V),nt[G]=V)}function v(){let G=r.newAttributes,V=r.enabledAttributes;for(let R=0,Y=V.length;R<Y;R++)V[R]!==G[R]&&(i.disableVertexAttribArray(R),V[R]=0)}function L(G,V,R,Y,nt,ot,K){K===!0?i.vertexAttribIPointer(G,V,R,nt,ot):i.vertexAttribPointer(G,V,R,Y,nt,ot)}function w(G,V,R,Y){y();let nt=Y.attributes,ot=R.getAttributes(),K=V.defaultAttributeValues;for(let at in ot){let it=ot[at];if(it.location>=0){let pt=nt[at];if(pt===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(pt=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(pt=G.instanceColor)),pt!==void 0){let Ct=pt.normalized,Nt=pt.itemSize,Jt=t.get(pt);if(Jt===void 0)continue;let I=Jt.buffer,O=Jt.type,F=Jt.bytesPerElement,b=O===i.INT||O===i.UNSIGNED_INT||pt.gpuType===ia;if(pt.isInterleavedBufferAttribute){let N=pt.data,k=N.isInterleavedBuffer===!0?N.stride:N.itemSize,z=pt.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let Z=0;Z<it.locationSize;Z++)d(it.location+Z,N.meshPerAttribute);G.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Z=0;Z<it.locationSize;Z++)g(it.location+Z);i.bindBuffer(i.ARRAY_BUFFER,I);for(let Z=0;Z<it.locationSize;Z++)L(it.location+Z,Nt/it.locationSize,O,Ct,k*F,(z+Nt/it.locationSize*Z)*F,b)}else{if(pt.isInstancedBufferAttribute){for(let N=0;N<it.locationSize;N++)d(it.location+N,pt.meshPerAttribute);G.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let N=0;N<it.locationSize;N++)g(it.location+N);i.bindBuffer(i.ARRAY_BUFFER,I);for(let N=0;N<it.locationSize;N++)L(it.location+N,Nt/it.locationSize,O,Ct,Nt*F,Nt/it.locationSize*N*F,b)}}else if(K!==void 0){let Ct=K[at];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(it.location,Ct);break;case 3:i.vertexAttrib3fv(it.location,Ct);break;case 4:i.vertexAttrib4fv(it.location,Ct);break;default:i.vertexAttrib1fv(it.location,Ct)}}}}v()}function E(){U();for(let G in n){let V=n[G];for(let R in V){let Y=V[R];for(let nt in Y){let ot=Y[nt];for(let K in ot)c(ot[K].object),delete ot[K];delete Y[nt]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let V=n[G.id];for(let R in V){let Y=V[R];for(let nt in Y){let ot=Y[nt];for(let K in ot)c(ot[K].object),delete ot[K];delete Y[nt]}}delete n[G.id]}function _(G){for(let V in n){let R=n[V];for(let Y in R){let nt=R[Y];if(nt[G.id]===void 0)continue;let ot=nt[G.id];for(let K in ot)c(ot[K].object),delete ot[K];delete nt[G.id]}}}function A(G){for(let V in n){let R=n[V],Y=G.isInstancedMesh===!0?G.id:0,nt=R[Y];if(nt!==void 0){for(let ot in nt){let K=nt[ot];for(let at in K)c(K[at].object),delete K[at];delete nt[ot]}delete R[Y],Object.keys(R).length===0&&delete n[V]}}}function U(){D(),a=!0,r!==s&&(r=s,h(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Fp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let m=0;m<c;m++)f+=h[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==vn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let A=_===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ye&&_!==tn&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(jt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:L,maxFragmentUniforms:w,maxSamples:E,samples:T}}function Op(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=c(p,f,0)},this.setState=function(p,f,m){let u=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,d=i.get(p);if(!s||u===null||u.length===0||r&&!g)r?c(null):h();else{let v=r?0:n,L=v*4,w=d.clippingState||null;l.value=w,w=c(u,f,L,m);for(let E=0;E!==L;++E)w[E]=e[E];d.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(p,f,m,u){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,u!==!0||g===null){let d=m+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let L=0,w=m;L!==y;++L,w+=4)a.copy(p[L]).applyMatrix4(v,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var hh=256,Bp=3,zp=20,Ih=256,Ph=16,kp=3,Vp=new J,Gp=new ne,qa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vp}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Gp));let g=new Xi(n,s,c);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=u,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hh,Va(t))}_fromTexture(t,e){t.mapping===Wn||t.mapping===ai?this._setSize(t.image.length===0?hh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xa(t,!1,!1),n=Math.log2(t)-Bp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hp(),this._integrationMaterial=Wp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ph);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ih*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Hp(){return Ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ih}u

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
	`)}function Wp(){return Ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ph}},`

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
	`)}function Xp(){return Ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zp}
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
	`)}function qp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ls||m===Ds)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let y=new Hs(u.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",h),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,u=m===Ls||m===Ds,y=m===Wn||m===ai;if(u||y){let g=e.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new qa(i)),g=u?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return u&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new qa(i)),g=u?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function o(f,m){return m===Ls?f.mapping=Wn:m===Ds&&(f.mapping=ai),f}function l(f){let m=0,u=6;for(let y=0;y<u;y++)f[y]!==void 0&&m++;return m===u}function h(f){let m=f.target;m.removeEventListener("dispose",h);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function c(f){let m=f.target;m.removeEventListener("dispose",c);let u=e.get(m);u!==void 0&&(e.delete(m),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Yp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let y=r.get(u);y&&(t.remove(y),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function h(u,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function c(u){let y=u.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function p(u){let y=u.index,g=u.attributes.position,d=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,L=g.count>=65535?ps:fs,w=new L(Math.ceil(v/3)*6,1),E=w.array;if(y!==null){let _=y.array;d=y.version;for(let A=0,U=0;A<v;A+=3){let D=_[A+0],G=_[A+1],V=_[A+2];E[U++]=D,E[U++]=G,E[U++]=G,E[U++]=V,E[U++]=V,E[U++]=D}}else{d=g.version;for(let _=0,A=0;_<v;_+=3){let U=_+0,D=_+1,G=_+2;E[A++]=U,E[A++]=D,E[A++]=D,E[A++]=G,E[A++]=G,E[A++]=U}}w.version=d;let T=r.get(u);T&&t.remove(T),r.set(u,w)}function f(u){let y=r.get(u);if(y){let g=u.index;g!==null&&y.version<g.version&&p(u)}else p(u);return r.get(u)}function m(){for(let u in s){let y=s[u].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:f,dispose:m}}function $p(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function h(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),e.update(f,n,m))}function c(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let y=0;for(let g=0;g<m;g++)y+=f[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Jp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kp(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==p){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],L=0;m===!0&&(L=1),u===!0&&(L=2),y===!0&&(L=3);let w=o.attributes.position.count*L,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*E*4*p),_=new cs(T,w,E,p);_.type=tn,_.needsUpdate=!0;let A=L*4;for(let D=0;D<p;D++){let G=g[D],V=d[D],R=v[D],Y=w*E*4*D;for(let nt=0;nt<G.count;nt++){let ot=nt*A;m===!0&&(s.fromBufferAttribute(G,nt),T[Y+ot+0]=s.x,T[Y+ot+1]=s.y,T[Y+ot+2]=s.z,T[Y+ot+3]=0),u===!0&&(s.fromBufferAttribute(V,nt),T[Y+ot+4]=s.x,T[Y+ot+5]=s.y,T[Y+ot+6]=s.z,T[Y+ot+7]=0),y===!0&&(s.fromBufferAttribute(R,nt),T[Y+ot+8]=s.x,T[Y+ot+9]=s.y,T[Y+ot+10]=s.z,T[Y+ot+11]=R.itemSize===4?s.w:1)}}f={count:p,texture:_,size:new ie(w,E)},n.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let u=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qp(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,p=h.geometry,f=t.get(h,p);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var jp={[Vo]:"LINEAR_TONE_MAPPING",[Go]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Ps]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function tm(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new an;c.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new be([0,2,0,0,2,0],2));let p=new kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(c,p),m=new Rs(-1,1,1,-1,0,1),u=null,y=null,g=!1,d,v=null,L=[],w=!1,E=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let A=0;A<L.length;A++){let U=L[A];U.setSize&&U.setSize(T,_)}},this.setEffects=function(T){L=T,w=L.length>0&&L[0].isRenderPass===!0;let _=a.width,A=a.height;L.length>0&&o===null&&(o=new Qe(_,A,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(_,A,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&L.some(D=>D.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&h===null&&(h=new Vn(_,A),r===!0&&(h.format=Pn,h.type=Mi)),a.dispose(),a.depthTexture=U?h:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let D=0;D<L.length;D++){let G=L[D];G.setSize&&G.setSize(_,A),U&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(T,_){if(g||T.toneMapping===In&&L.length===0)return!1;if(v=_,_!==null){let A=_.width,U=_.height;(a.width!==A||a.height!==U)&&this.setSize(A,U)}return w===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=In,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=d,g=!0;let _=performance.now(),A=(_-E)/1e3;E=_;let U=a,D=o;for(let G=0;G<L.length;G++){let V=L[G];V.enabled!==!1&&(V.render(T,D,U,A),V.needsSwap!==!1&&(U=D,D=D===o?l:o))}if(u!==T.outputColorSpace||y!==T.toneMapping){u=T.outputColorSpace,y=T.toneMapping,p.defines={},le.getTransfer(u)===fe&&(p.defines.SRGB_TRANSFER="");let G=jp[y];G&&(p.defines[G]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(v),T.render(f,m),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Lh=new Ge,Dh=new Vn(1,1),Nh=new vs(1),Fh=new cs,Uh=new Ur,Oh=new _s,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Ki(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),Re(e,n)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),Re(e,n)}}function om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),Re(e,n)}}function lm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function $a(i){return i.version===0&&(i.compareFunction=il,i.needsUpdate=!0),i}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$a(Dh):r=Lh,e.setTexture2D(t||r,s)}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$a(Nh):r=Oh,e.setTextureCube(t||r,s)}function vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function ym(i){switch(i){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return vm}}function Mm(i,t){i.uniform1fv(this.addr,t)}function Sm(i,t){let e=Ki(t,this.size,2);i.uniform2fv(this.addr,e)}function bm(i,t){let e=Ki(t,this.size,3);i.uniform3fv(this.addr,e)}function wm(i,t){let e=Ki(t,this.size,4);i.uniform4fv(this.addr,e)}function Tm(i,t){let e=Ki(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Am(i,t){let e=Ki(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Em(i,t){let e=Ki(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cm(i,t){i.uniform1iv(this.addr,t)}function Rm(i,t){i.uniform2iv(this.addr,t)}function Im(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Lm(i,t){i.uniform1uiv(this.addr,t)}function Dm(i,t){i.uniform2uiv(this.addr,t)}function Nm(i,t){i.uniform3uiv(this.addr,t)}function Fm(i,t){i.uniform4uiv(this.addr,t)}function Um(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$a(Dh):a=Lh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Om(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uh,r[a])}function Bm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$a(Nh):a=Oh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fh,r[a])}function km(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return wm;case 35674:return Tm;case 35675:return Am;case 35676:return Em;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Im;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}},Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function Vm(i,t,e){let n=i.name,s=n.length;for(xl.lastIndex=0;;){let r=xl.exec(n),a=xl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){gh(e,h===void 0?new Ml(o,i,t):new Sl(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new bl(o),gh(e,p)),e=p}}}var $i=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gm=37297,Hm=0;function Wm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xh=new ee;function Xm(i){le._getMatrix(xh,le.workingColorSpace,i);let t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case os:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wm(i.getShaderSource(t),o)}else return r}function qm(i,t){let e=Xm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ym={[Vo]:"Linear",[Go]:"Reinhard",[Ho]:"Cineon",[Wo]:"ACESFilmic",[qo]:"AgX",[Ps]:"Neutral",[Xo]:"Custom"};function Zm(i,t){let e=Ym[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new J;function $m(){le.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Km(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(jm,t0)}function t0(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wl(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(i){return i.replace(e0,n0)}function n0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var i0={[_i]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function s0(i){return i0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r0={[ai]:"ENVMAP_MODE_REFRACTION"};function a0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o0={[ko]:"ENVMAP_BLENDING_MULTIPLY",[Vc]:"ENVMAP_BLENDING_MIX",[Gc]:"ENVMAP_BLENDING_ADD"};function l0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o0[i.combine]||"ENVMAP_BLENDING_NONE"}function c0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=s0(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=a0(e),p=l0(e),f=Jm(e),m=Km(r),u=s.createProgram(),y,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),g.length>0&&(g+=`
`)):(y=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),g=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?se.tonemapping_pars_fragment:"",e.toneMapping!==In?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=wl(a),a=yh(a,e),a=Mh(a,e),o=wl(o),o=yh(o,e),o=Mh(o,e),a=Sh(a),o=Sh(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=d+y+a,L=d+g+o,w=_h(s,s.VERTEX_SHADER,v),E=_h(s,s.FRAGMENT_SHADER,L);s.attachShader(u,w),s.attachShader(u,E),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function T(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(u)||"",V=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(E)||"",Y=G.trim(),nt=V.trim(),ot=R.trim(),K=!0,at=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,w,E);else{let it=vh(s,w,"vertex"),pt=vh(s,E,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+it+`
`+pt)}else Y!==""?jt("WebGLProgram: Program Info Log:",Y):(nt===""||ot==="")&&(at=!1);at&&(D.diagnostics={runnable:K,programLog:Y,vertexShader:{log:nt,prefix:y},fragmentShader:{log:ot,prefix:g}})}s.deleteShader(w),s.deleteShader(E),_=new $i(s,u),A=Qm(s,u)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(u,Gm)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=w,this.fragmentShader=E,this}var h0=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=h0++,this.code=t,this.usedTimes=0}};function u0(i){return i===oi||i===Bs||i===zs}function d0(i,t,e,n,s,r){let a=new hs,o=new Tl,l=new Set,h=[],c=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function u(_,A,U,D,G,V){let R=D.fog,Y=G.geometry,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=t.get(_.envMap||nt,ot),at=f[_.type],it=n.precision;_.precision!==null&&(it=n.getMaxPrecision(_.precision),it!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",it,"instead."));let pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ct=pt!==void 0?pt.length:0,Nt=0;Y.morphAttributes.position!==void 0&&(Nt=1),Y.morphAttributes.normal!==void 0&&(Nt=2),Y.morphAttributes.color!==void 0&&(Nt=3);let Jt,I,O,F;if(at){let wt=Dn[at];Jt=wt.vertexShader,I=wt.fragmentShader}else{Jt=_.vertexShader,I=_.fragmentShader;let wt=o.getVertexShaderStage(_),Zt=o.getFragmentShaderStage(_);o.update(_,wt,Zt),O=wt.id,F=Zt.id}let b=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),k=G.isInstancedMesh===!0,z=G.isBatchedMesh===!0,Z=!!_.map,lt=!!_.matcap,X=!!K,$=X&&K.isPMREMTexture===!0,xt=!!_.aoMap,vt=!!_.lightMap,W=!!_.bumpMap&&_.wireframe===!1,ct=!!_.normalMap,Ot=!!_.displacementMap,Mt=!!_.emissiveMap,It=!!_.metalnessMap,Bt=!!_.roughnessMap,Tt=_.anisotropy>0,B=_.clearcoat>0,Gt=_.diffuseRoughness>0,Pt=_.dispersion>0,Ft=_.retroreflectivity>0,yt=_.iridescence>0,Kt=_.sheen>0,zt=_.transmission>0,qt=Tt&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,M=B&&!!_.clearcoatNormalMap,Q=B&&!!_.clearcoatRoughnessMap,St=Gt&&!!_.diffuseRoughnessMap,gt=yt&&!!_.iridescenceMap,At=yt&&!!_.iridescenceThicknessMap,Et=Kt&&!!_.sheenColorMap,ht=Kt&&!!_.sheenRoughnessMap,ut=!!_.specularMap,Rt=!!_.specularColorMap,et=!!_.specularIntensityMap,C=zt&&!!_.transmissionMap,q=zt&&!!_.thicknessMap,rt=!!_.gradientMap,dt=!!_.alphaMap,ft=_.alphaTest>0,bt=!!_.alphaHash,kt=!!_.extensions,mt=In;_.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Ht=$?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,_t={shaderID:at,shaderType:_.type,shaderName:_.name,vertexShader:Jt,fragmentShader:I,defines:_.defines,customVertexShaderID:O,customFragmentShaderID:F,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:it,batching:z,batchingColor:z&&G._colorsTexture!==null,instancing:k,instancingColor:k&&G.instanceColor!==null,instancingMorph:k&&G.morphTexture!==null,outputColorSpace:b===null?i.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Z,matcap:lt,envMap:X,envMapMode:X&&K.mapping,envMapPMREM:$,envMapMaxLod:$?Ht.length-1:null,envMapSize:$?Ht[0].width:null,aoMap:xt,lightMap:vt,bumpMap:W,normalMap:ct,displacementMap:Ot,emissiveMap:Mt,normalMapObjectSpace:ct&&_.normalMapType===Xc,normalMapTangentSpace:ct&&_.normalMapType===ka,packedNormalMap:ct&&_.normalMapType===ka&&u0(_.normalMap.format),metalnessMap:It,roughnessMap:Bt,anisotropy:Tt,anisotropyMap:qt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:Q,diffuseRoughness:Gt,diffuseRoughnessMap:St,dispersion:Pt,retroreflection:Ft,iridescence:yt,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:Kt,sheenColorMap:Et,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Rt,specularIntensityMap:et,transmission:zt,transmissionMap:C,thicknessMap:q,gradientMap:rt,opaque:_.transparent===!1&&_.blending===Yi&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:bt,combine:_.combine,mapUv:Z&&m(_.map.channel),aoMapUv:xt&&m(_.aoMap.channel),lightMapUv:vt&&m(_.lightMap.channel),bumpMapUv:W&&m(_.bumpMap.channel),normalMapUv:ct&&m(_.normalMap.channel),displacementMapUv:Ot&&m(_.displacementMap.channel),emissiveMapUv:Mt&&m(_.emissiveMap.channel),metalnessMapUv:It&&m(_.metalnessMap.channel),roughnessMapUv:Bt&&m(_.roughnessMap.channel),anisotropyMapUv:qt&&m(_.anisotropyMap.channel),clearcoatMapUv:P&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:At&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&m(_.sheenRoughnessMap.channel),specularMapUv:ut&&m(_.specularMap.channel),specularColorMapUv:Rt&&m(_.specularColorMap.channel),specularIntensityMapUv:et&&m(_.specularIntensityMap.channel),transmissionMapUv:C&&m(_.transmissionMap.channel),thicknessMapUv:q&&m(_.thicknessMap.channel),alphaMapUv:dt&&m(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ct||Tt),vertexNormals:!!Y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(Z||dt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Y.attributes.normal===void 0&&ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:N,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Nt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Z&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rn,flipSided:_.side===He,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&_.extensions.multiDraw===!0||z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function y(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)A.push(U),A.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(A,_),d(A,_)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function d(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let A=f[_.type],U;if(A){let D=Dn[A];U=sh.clone(D.uniforms)}else U=_.uniforms;return U}function L(_,A){let U=c.get(A);return U!==void 0?++U.usedTimes:(U=new c0(i,A,_,s),h.push(U),c.set(A,U)),U}function w(_){if(--_.usedTimes===0){let A=h.indexOf(_);h[A]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:v,acquireProgram:L,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:T}}function f0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Th(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,u,y,g,d){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:m,material:u,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:d},i[t]=v):(v.id=f.id,v.object=f,v.geometry=m,v.material=u,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=g,v.group=d),t++,v}function l(f,m,u,y,g,d,v){v.reversedDepth===!0&&(g=-g);let L=o(f,m,u,y,g,d);u.transmission>0?n.push(L):u.transparent===!0?s.push(L):e.push(L)}function h(f,m,u,y,g,d){let v=o(f,m,u,y,g,d);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):e.unshift(v)}function c(f,m){e.length>1&&e.sort(f||p0),n.length>1&&n.sort(m||wh),s.length>1&&s.sort(m||wh)}function p(){for(let f=t,m=i.length;f<m;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:p,sort:c}}function m0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Th,i.set(n,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new ne};break;case"SpotLight":e={position:new J,direction:new J,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function _0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x0=0;function v0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y0(i){let t=new g0,e=_0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new pe,a=new pe;function o(h){let c=0,p=0,f=0,m=0,u=0,y=0,g=0,d=0,v=0,L=0,w=0,E=0,T=0,_=0,A=0,U=0;h.sort(v0);for(let G=0,V=h.length;G<V;G++){let R=h[G],Y=R.color,nt=R.intensity,ot=R.distance,K=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===oi?K=R.shadow.map.texture:K=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=Y.r*nt,p+=Y.g*nt,f+=Y.b*nt;else if(R.isSunLight){let at=t.get(R);if(at.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,pt=e.get(R);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[u]=pt,n.sunShadowMap[u]=K;let Ct=it.getViewportCount();for(let Nt=0;Nt<Ct;Nt++)n.sunShadowMatrix[y+Nt]=it.getMatrix(Nt),n.sunShadowCascade[y+Nt]=it._cascadeData[Nt];y+=Ct,u++}n.sun[m]=at,m++}else if(R.isDirectionalLight){let at=t.get(R);if(at.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,pt=e.get(R);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,n.directionalShadow[g]=pt,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=R.shadow.matrix,E++}n.directional[g]=at,g++}else if(R.isSpotLight){let at=t.get(R);at.position.setFromMatrixPosition(R.matrixWorld),at.color.copy(Y).multiplyScalar(nt),at.distance=ot,at.coneCos=Math.cos(R.angle),at.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),at.decay=R.decay,n.spot[v]=at;let it=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,it.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[v]=it.matrix,R.castShadow){let pt=e.get(R);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,n.spotShadow[v]=pt,n.spotShadowMap[v]=K,_++}v++}else if(R.isRectAreaLight){let at=t.get(R);at.color.copy(Y).multiplyScalar(nt),at.halfWidth.set(R.width*.5,0,0),at.halfHeight.set(0,R.height*.5,0),n.rectArea[L]=at,L++}else if(R.isPointLight){let at=t.get(R);if(at.color.copy(R.color).multiplyScalar(R.intensity),at.distance=R.distance,at.decay=R.decay,R.castShadow){let it=R.shadow,pt=e.get(R);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,pt.shadowCameraNear=it.camera.near,pt.shadowCameraFar=it.camera.far,n.pointShadow[d]=pt,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=R.shadow.matrix,T++}n.point[d]=at,d++}else if(R.isHemisphereLight){let at=t.get(R);at.skyColor.copy(R.color).multiplyScalar(nt),at.groundColor.copy(R.groundColor).multiplyScalar(nt),n.hemi[w]=at,w++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=f;let D=n.hash;(D.sunLength!==m||D.directionalLength!==g||D.pointLength!==d||D.spotLength!==v||D.rectAreaLength!==L||D.hemiLength!==w||D.numSunShadows!==u||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==A)&&(n.sun.length=m,n.directional.length=g,n.spot.length=v,n.rectArea.length=L,n.point.length=d,n.hemi.length=w,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-U,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=U,D.sunLength=m,D.directionalLength=g,D.pointLength=d,D.spotLength=v,D.rectAreaLength=L,D.hemiLength=w,D.numSunShadows=u,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=A,n.version=x0++)}function l(h,c){let p=0,f=0,m=0,u=0,y=0,g=0,d=c.matrixWorldInverse;for(let v=0,L=h.length;v<L;v++){let w=h[v];if(w.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(d),p++}else if(w.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),f++}else if(w.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),u++}else if(w.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(w.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),m++}else if(w.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n}}function Ah(i){let t=new y0(i),e=[],n=[],s=[];function r(p){c.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function h(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function M0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ah(i),t.set(s,[o])):r>=a.length?(o=new Ah(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`,w0=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],T0=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Eh=new pe,Vs=new J,vl=new J;function A0(i,t,e){let n=new ti,s=new ie,r=new ie,a=new ve,o=new Vr,l=new Gr,h={},c=e.maxTextureSize,p={[ri]:He,[He]:ri,[Rn]:Rn},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:S0,fragmentShader:b0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new an;u.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_i;let d=this.type;this.render=function(T,_,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Sc&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_i);let U=i.getRenderTarget(),D=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),V=i.state;V.setBlending(xi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let R=d!==this.type;R&&_.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(nt=>nt.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,nt=T.length;Y<nt;Y++){let ot=T[Y],K=ot.shadow;if(K===void 0){jt("WebGLShadowMap:",ot,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let at=K.getFrameExtents();s.multiply(at),r.copy(K.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/at.x),s.x=r.x*at.x,K.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/at.y),s.y=r.y*at.y,K.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=it,K.map===null||R===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===qi){if(ot.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Qe(s.x,s.y,{format:oi,type:xn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),K.map.texture.name=ot.name+".shadowMap",K.map.depthTexture=new Vn(s.x,s.y,tn),K.map.depthTexture.name=ot.name+".shadowMapDepth",K.map.depthTexture.format=Tn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=we,K.map.depthTexture.magFilter=we}else ot.isPointLight?(K.map=new Hs(s.x),K.map.depthTexture=new vs(s.x,_n)):(K.map=new Qe(s.x,s.y),K.map.depthTexture=new Vn(s.x,s.y,_n)),K.map.depthTexture.name=ot.name+".shadowMap",K.map.depthTexture.format=Tn,this.type===_i?(K.map.depthTexture.compareFunction=it?nl:el,K.map.depthTexture.minFilter=ke,K.map.depthTexture.magFilter=ke):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=we,K.map.depthTexture.magFilter=we);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let pt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ot.isPointLight!==!0&&K.updateMatrices(ot,A);let Ct=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Nt=0;Nt<pt;Nt++){let Jt=K.getCamera(Nt);if(ot.isPointLight){let I=K.camera,O=K.matrix,F=ot.distance||I.far;F!==I.far&&(I.far=F,I.updateProjectionMatrix()),Vs.setFromMatrixPosition(ot.matrixWorld),I.position.copy(Vs),vl.copy(I.position),vl.add(w0[Nt]),I.up.copy(T0[Nt]),I.lookAt(vl),I.updateMatrixWorld(),O.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Eh.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Eh,I.coordinateSystem,I.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Nt),i.clear();else{Nt===0&&(i.setRenderTarget(K.map),i.clear());let I=K.getViewport(Nt);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),V.viewport(a)}n=K.getFrustum(Nt),w(_,A,Jt,ot,Ct,this.type)}K.isPointLightShadow!==!0&&this.type===qi&&v(K,A),K.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(U,D,G)};function v(T,_){let A=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qe(s.x,s.y,{format:oi,type:xn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,A,f,y,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,A,m,y,null)}function L(T,_,A,U){let D=null,G=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)D=G;else if(D=A.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=D.uuid,R=_.uuid,Y=h[V];Y===void 0&&(Y={},h[V]=Y);let nt=Y[R];nt===void 0&&(nt=D.clone(),Y[R]=nt,_.addEventListener("dispose",E)),D=nt}if(D.visible=_.visible,D.wireframe=_.wireframe,U===qi?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:p[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=A}return D}function w(T,_,A,U,D,G){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===qi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let Y=t.update(T),nt=T.material;if(Array.isArray(nt)){let ot=Y.groups;for(let K=0,at=ot.length;K<at;K++){let it=ot[K],pt=nt[it.materialIndex];if(pt&&pt.visible){let Ct=L(T,pt,U,G);T.onBeforeShadow(i,T,_,A,Y,Ct,it),i.renderBufferDirect(A,null,Y,Ct,T,it),T.onAfterShadow(i,T,_,A,Y,Ct,it)}}}else if(nt.visible){let ot=L(T,nt,U,G);T.onBeforeShadow(i,T,_,A,Y,ot,null),i.renderBufferDirect(A,null,Y,ot,T,null),T.onAfterShadow(i,T,_,A,Y,ot,null)}}let R=T.children;for(let Y=0,nt=R.length;Y<nt;Y++)w(R[Y],_,A,U,D,G)}function E(T){T.target.removeEventListener("dispose",E);for(let A in h){let U=h[A],D=T.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function E0(i,t){function e(){let C=!1,q=new ve,rt=null,dt=new ve(0,0,0,0);return{setMask:function(ft){rt!==ft&&!C&&(i.colorMask(ft,ft,ft,ft),rt=ft)},setLocked:function(ft){C=ft},setClear:function(ft,bt,kt,mt,Ht){Ht===!0&&(ft*=mt,bt*=mt,kt*=mt),q.set(ft,bt,kt,mt),dt.equals(q)===!1&&(i.clearColor(ft,bt,kt,mt),dt.copy(q))},reset:function(){C=!1,rt=null,dt.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,rt=null,dt=null,ft=null;return{setReversed:function(bt){if(q!==bt){let kt=t.get("EXT_clip_control");bt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),q=bt;let mt=ft;ft=null,this.setClear(mt)}},getReversed:function(){return q},setTest:function(bt){bt?N(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!C&&(i.depthMask(bt),rt=bt)},setFunc:function(bt){if(q&&(bt=nh[bt]),dt!==bt){switch(bt){case br:i.depthFunc(i.NEVER);break;case wr:i.depthFunc(i.ALWAYS);break;case Tr:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Ar:i.depthFunc(i.EQUAL);break;case Er:i.depthFunc(i.GEQUAL);break;case Cr:i.depthFunc(i.GREATER);break;case Rr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=bt}},setLocked:function(bt){C=bt},setClear:function(bt){ft!==bt&&(ft=bt,q&&(bt=1-bt),i.clearDepth(bt))},reset:function(){C=!1,rt=null,dt=null,ft=null,q=!1}}}function s(){let C=!1,q=null,rt=null,dt=null,ft=null,bt=null,kt=null,mt=null,Ht=null;return{setTest:function(_t){C||(_t?N(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(_t){q!==_t&&!C&&(i.stencilMask(_t),q=_t)},setFunc:function(_t,wt,Zt){(rt!==_t||dt!==wt||ft!==Zt)&&(i.stencilFunc(_t,wt,Zt),rt=_t,dt=wt,ft=Zt)},setOp:function(_t,wt,Zt){(bt!==_t||kt!==wt||mt!==Zt)&&(i.stencilOp(_t,wt,Zt),bt=_t,kt=wt,mt=Zt)},setLocked:function(_t){C=_t},setClear:function(_t){Ht!==_t&&(i.clearStencil(_t),Ht=_t)},reset:function(){C=!1,q=null,rt=null,dt=null,ft=null,bt=null,kt=null,mt=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},p={},f={},m=new WeakMap,u=[],y=null,g=!1,d=null,v=null,L=null,w=null,E=null,T=null,_=null,A=new ne(0,0,0),U=0,D=!1,G=null,V=null,R=null,Y=null,nt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,at=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(it)[1]),K=at>=1):it.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),K=at>=2);let pt=null,Ct={},Nt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),I=new ve().fromArray(Nt),O=new ve().fromArray(Jt);function F(C,q,rt,dt){let ft=new Uint8Array(4),bt=i.createTexture();i.bindTexture(C,bt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<rt;kt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(q+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return bt}let b={};b[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),b[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),b[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),b[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(i.DEPTH_TEST),a.setFunc(Bi),ct(!1),Ot(No),N(i.CULL_FACE),vt(xi);function N(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function k(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function z(C,q){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[C]===q?!1:(i.bindFramebuffer(C,q),f[C]=q,!0)}function Z(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function lt(C,q){let rt=u,dt=!1;if(C){rt=m.get(q),rt===void 0&&(rt=[],m.set(q,rt));let ft=C.textures;if(rt.length!==ft.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,kt=ft.length;bt<kt;bt++)rt[bt]=i.COLOR_ATTACHMENT0+bt;rt.length=ft.length,dt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(rt)}function X(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let $={[vi]:i.FUNC_ADD,[wc]:i.FUNC_SUBTRACT,[Tc]:i.FUNC_REVERSE_SUBTRACT};$[Ac]=i.MIN,$[Ec]=i.MAX;let xt={[Cc]:i.ZERO,[Rc]:i.ONE,[Ic]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Uc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Lc]:i.DST_ALPHA,[Pc]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Dc]:i.ONE_MINUS_DST_ALPHA,[Oc]:i.CONSTANT_COLOR,[Bc]:i.ONE_MINUS_CONSTANT_COLOR,[zc]:i.CONSTANT_ALPHA,[kc]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,q,rt,dt,ft,bt,kt,mt,Ht,_t){if(C===xi){g===!0&&(k(i.BLEND),g=!1);return}if(g===!1&&(N(i.BLEND),g=!0),C!==bc){if(C!==d||_t!==D){if((v!==vi||E!==vi)&&(i.blendEquation(i.FUNC_ADD),v=vi,E=vi),_t)switch(C){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",C);break}else switch(C){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uo:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",C);break}L=null,w=null,T=null,_=null,A.set(0,0,0),U=0,d=C,D=_t}return}ft=ft||q,bt=bt||rt,kt=kt||dt,(q!==v||ft!==E)&&(i.blendEquationSeparate($[q],$[ft]),v=q,E=ft),(rt!==L||dt!==w||bt!==T||kt!==_)&&(i.blendFuncSeparate(xt[rt],xt[dt],xt[bt],xt[kt]),L=rt,w=dt,T=bt,_=kt),(mt.equals(A)===!1||Ht!==U)&&(i.blendColor(mt.r,mt.g,mt.b,Ht),A.copy(mt),U=Ht),d=C,D=!1}function W(C,q){C.side===Rn?k(i.CULL_FACE):N(i.CULL_FACE);let rt=C.side===He;q&&(rt=!rt),ct(rt),C.blending===Yi&&C.transparent===!1?vt(xi):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;o.setTest(dt),dt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),It(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(C){G!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),G=C)}function Ot(C){C!==yc?(N(i.CULL_FACE),C!==V&&(C===No?i.cullFace(i.BACK):C===Mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),V=C}function Mt(C){C!==R&&(K&&i.lineWidth(C),R=C)}function It(C,q,rt){C?(N(i.POLYGON_OFFSET_FILL),(Y!==q||nt!==rt)&&(Y=q,nt=rt,a.getReversed()&&(q=-q,rt=-rt),i.polygonOffset(q,rt))):k(i.POLYGON_OFFSET_FILL)}function Bt(C){C?N(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Tt(C){C===void 0&&(C=i.TEXTURE0+ot-1),pt!==C&&(i.activeTexture(C),pt=C)}function B(C,q,rt){rt===void 0&&(pt===null?rt=i.TEXTURE0+ot-1:rt=pt);let dt=Ct[rt];dt===void 0&&(dt={type:void 0,texture:void 0},Ct[rt]=dt),(dt.type!==C||dt.texture!==q)&&(pt!==rt&&(i.activeTexture(rt),pt=rt),i.bindTexture(C,q||b[C]),dt.type=C,dt.texture=q)}function Gt(){let C=Ct[pt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function yt(){try{i.texSubImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function P(){try{i.texStorage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Q(){try{i.texImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function St(){try{i.texImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function gt(C){return p[C]!==void 0?p[C]:i.getParameter(C)}function At(C,q){p[C]!==q&&(i.pixelStorei(C,q),p[C]=q)}function Et(C){I.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),I.copy(C))}function ht(C){O.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),O.copy(C))}function ut(C,q){let rt=h.get(q);rt===void 0&&(rt=new WeakMap,h.set(q,rt));let dt=rt.get(C);dt===void 0&&(dt=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,dt,dt),rt.set(C,dt))}function Rt(C,q,rt){let ft=h.get(q).get(C);l[ft]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,rt),l[ft]=rt)}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},pt=null,Ct={},f={},l={},m=new WeakMap,u=[],y=null,g=!1,d=null,v=null,L=null,w=null,E=null,T=null,_=null,A=new ne(0,0,0),U=0,D=!1,G=null,V=null,R=null,Y=null,nt=null,I.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:N,disable:k,bindFramebuffer:z,getBoundFramebuffer:Z,drawBuffers:lt,useProgram:X,setBlending:vt,setMaterial:W,setFlipSided:ct,setCullFace:Ot,setLineWidth:Mt,setPolygonOffset:It,setScissorTest:Bt,activeTexture:Tt,bindTexture:B,unbindTexture:Gt,compressedTexImage2D:Pt,compressedTexImage3D:Ft,texImage2D:Q,texImage3D:St,pixelStorei:At,getParameter:gt,updateUBOMapping:ut,uniformBlockBinding:Rt,texStorage2D:P,texStorage3D:M,texSubImage2D:yt,texSubImage3D:Kt,compressedTexSubImage2D:zt,compressedTexSubImage3D:qt,scissor:Et,viewport:ht,reset:et}}function C0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ie,c=new WeakMap,p=new Set,f,m=new WeakMap,u=new Set,y=new FinalizationRegistry(P=>u.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,M){return g?new OffscreenCanvas(P,M):ls("canvas")}function v(P,M,Q){let St=1,gt=qt(P);if((gt.width>Q||gt.height>Q)&&(St=Q/Math.max(gt.width,gt.height)),St<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let At=Math.floor(St*gt.width),Et=Math.floor(St*gt.height);f===void 0&&(f=d(At,Et));let ht=M?d(At,Et):f;return ht.width=At,ht.height=Et,ht.getContext("2d").drawImage(P,0,0,At,Et),jt("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+At+"x"+Et+")."),ht}else return"data"in P&&jt("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function L(P){return P.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,M,Q,St,gt,At=!1){if(P!==null){if(i[P]!==void 0)return i[P];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Et;St&&(Et=t.get("EXT_texture_norm16"),Et||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=M;if(M===i.RED&&(Q===i.FLOAT&&(ht=i.R32F),Q===i.HALF_FLOAT&&(ht=i.R16F),Q===i.UNSIGNED_BYTE&&(ht=i.R8),Q===i.UNSIGNED_SHORT&&Et&&(ht=Et.R16_EXT),Q===i.SHORT&&Et&&(ht=Et.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.R8UI),Q===i.UNSIGNED_SHORT&&(ht=i.R16UI),Q===i.UNSIGNED_INT&&(ht=i.R32UI),Q===i.BYTE&&(ht=i.R8I),Q===i.SHORT&&(ht=i.R16I),Q===i.INT&&(ht=i.R32I)),M===i.RG&&(Q===i.FLOAT&&(ht=i.RG32F),Q===i.HALF_FLOAT&&(ht=i.RG16F),Q===i.UNSIGNED_BYTE&&(ht=i.RG8),Q===i.UNSIGNED_SHORT&&Et&&(ht=Et.RG16_EXT),Q===i.SHORT&&Et&&(ht=Et.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RG16UI),Q===i.UNSIGNED_INT&&(ht=i.RG32UI),Q===i.BYTE&&(ht=i.RG8I),Q===i.SHORT&&(ht=i.RG16I),Q===i.INT&&(ht=i.RG32I)),M===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),Q===i.UNSIGNED_INT&&(ht=i.RGB32UI),Q===i.BYTE&&(ht=i.RGB8I),Q===i.SHORT&&(ht=i.RGB16I),Q===i.INT&&(ht=i.RGB32I)),M===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ht=i.RGBA32UI),Q===i.BYTE&&(ht=i.RGBA8I),Q===i.SHORT&&(ht=i.RGBA16I),Q===i.INT&&(ht=i.RGBA32I)),M===i.RGB&&(Q===i.UNSIGNED_SHORT&&Et&&(ht=Et.RGB16_EXT),Q===i.SHORT&&Et&&(ht=Et.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),M===i.RGBA){let ut=At?os:le.getTransfer(gt);Q===i.FLOAT&&(ht=i.RGBA32F),Q===i.HALF_FLOAT&&(ht=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ht=ut===fe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Et&&(ht=Et.RGBA16_EXT),Q===i.SHORT&&Et&&(ht=Et.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function _(P,M){let Q;return P?M===null||M===_n||M===Mi?Q=i.DEPTH24_STENCIL8:M===tn?Q=i.DEPTH32F_STENCIL8:M===Zi&&(Q=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_n||M===Mi?Q=i.DEPTH_COMPONENT24:M===tn?Q=i.DEPTH_COMPONENT32F:M===Zi&&(Q=i.DEPTH_COMPONENT16),Q}function A(P,M){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==we&&P.minFilter!==ke?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function U(P){let M=new WeakRef(P);n.get(P).__ref=M,u.add(M),y.register(P,M,M)}function D(P){let M=n.get(P).__ref;M!==void 0&&(u.delete(M),y.unregister(M))}function G(P){R(P.target)}function V(P){Y(P.target)}function R(P){P.removeEventListener("dispose",G),D(P),ot(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&p.delete(P)}function Y(P){P.removeEventListener("dispose",V),D(P),at(P)}function nt(){for(let P of u){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?Y(M):R(M))}u.clear(),p.clear()}function ot(P){let M=n.get(P);if(M.__webglInit===void 0)return;let Q=P.source,St=m.get(Q);if(St){let gt=St[M.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&K(P),Object.keys(St).length===0&&m.delete(Q)}n.remove(P)}function K(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let Q=P.source,St=m.get(Q);delete St[M.__cacheKey],a.memory.textures--}function at(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Q=P.depthTexture;if(Q&&Q.renderTarget===P&&R(Q),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(M.__webglFramebuffer[gt]))for(let At=0;At<M.__webglFramebuffer[gt].length;At++)i.deleteFramebuffer(M.__webglFramebuffer[gt][At]);else i.deleteFramebuffer(M.__webglFramebuffer[gt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[gt])}else{if(Array.isArray(M.__webglFramebuffer))for(let gt=0;gt<M.__webglFramebuffer.length;gt++)i.deleteFramebuffer(M.__webglFramebuffer[gt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let gt=0;gt<M.__webglColorRenderbuffer.length;gt++)M.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[gt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let St=P.textures;for(let gt=0,At=St.length;gt<At;gt++){let Et=n.get(St[gt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(St[gt])}n.remove(P)}let it=0;function pt(){it=0}function Ct(){return it}function Nt(P){it=P}function Jt(){let P=it;return P>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,P}function I(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function O(P,M){let Q=n.get(P);if(P.isVideoTexture&&Kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){let St=P.image;if(St===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(Q,P,M);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+M)}function F(P,M){let Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){vt(Q,P,M);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+M)}function b(P,M){let Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){vt(Q,P,M);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+M)}function N(P,M){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){W(Q,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+M)}let k={[Ir]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},z={[we]:i.NEAREST,[na]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Hc]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Z={[Yc]:i.NEVER,[il]:i.ALWAYS,[Zc]:i.LESS,[el]:i.LEQUAL,[$c]:i.EQUAL,[nl]:i.GEQUAL,[Jc]:i.GREATER,[Kc]:i.NOTEQUAL};function lt(P,M){let Q=M.magFilter,St=M.minFilter;if(M.type===tn&&M.format!==Tn&&M.format!==Pn&&t.has("OES_texture_float_linear")===!1&&((Q!==we||St!==we&&St!==na)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=we,St=St!==we&&St!==ke&&M.mipmaps.length>0?na:we),i.texParameteri(P,i.TEXTURE_WRAP_S,k[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,k[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,k[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,z[Q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,z[St]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==Zo&&M.minFilter!==yi||M.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function X(P,M){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",G),U(M));let St=M.source,gt=m.get(St);gt===void 0&&(gt={},m.set(St,gt));let At=I(M);if(At!==P.__cacheKey){gt[At]===void 0&&(gt[At]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),gt[At].usedTimes++;let Et=gt[P.__cacheKey];Et!==void 0&&(gt[P.__cacheKey].usedTimes--,Et.usedTimes===0&&K(M)),P.__cacheKey=At,P.__webglTexture=gt[At].texture}return Q}function $(P,M,Q){return Math.floor(Math.floor(P/Q)/M)}function xt(P,M,Q,St){let At=P.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Q,St,M.data);else{At.sort((et,C)=>et.start-C.start);let Et=0;for(let et=1;et<At.length;et++){let C=At[Et],q=At[et],rt=C.start+C.count,dt=$(q.start,M.width,4),ft=$(C.start,M.width,4);q.start<=rt+1&&dt===ft&&$(q.start+q.count-1,M.width,4)===dt?C.count=Math.max(C.count,q.start+q.count-C.start):(++Et,At[Et]=q)}At.length=Et+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let et=0,C=At.length;et<C;et++){let q=At[et],rt=Math.floor(q.start/4),dt=Math.ceil(q.count/4),ft=rt%M.width,bt=Math.floor(rt/M.width),kt=dt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,ft,bt,kt,mt,Q,St,M.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function vt(P,M,Q){let St=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(St=i.TEXTURE_3D);let gt=X(P,M),At=M.source;e.bindTexture(St,P.__webglTexture,i.TEXTURE0+Q);let Et=n.get(At);if(At.version!==Et.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let mt=le.getPrimaries(le.workingColorSpace),Ht=M.colorSpace===Xn?null:le.getPrimaries(M.colorSpace),_t=M.colorSpace===Xn||mt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ut=v(M.image,!1,s.maxTextureSize);ut=zt(M,ut);let Rt=r.convert(M.format,M.colorSpace),et=r.convert(M.type),C=T(M.internalFormat,Rt,et,M.normalized,M.colorSpace,M.isVideoTexture);lt(St,M);let q,rt=M.mipmaps,dt=M.isVideoTexture!==!0,ft=Et.__version===void 0||gt===!0,bt=At.dataReady,kt=A(M,ut);if(M.isDepthTexture)C=_(M.format===Pn,M.type),ft&&(dt?e.texStorage2D(i.TEXTURE_2D,1,C,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,C,ut.width,ut.height,0,Rt,et,null));else if(M.isDataTexture)if(rt.length>0){dt&&ft&&e.texStorage2D(i.TEXTURE_2D,kt,C,rt[0].width,rt[0].height);for(let mt=0,Ht=rt.length;mt<Ht;mt++)q=rt[mt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,q.width,q.height,Rt,et,q.data):e.texImage2D(i.TEXTURE_2D,mt,C,q.width,q.height,0,Rt,et,q.data);M.generateMipmaps=!1}else dt?(ft&&e.texStorage2D(i.TEXTURE_2D,kt,C,ut.width,ut.height),bt&&xt(M,ut,Rt,et)):e.texImage2D(i.TEXTURE_2D,0,C,ut.width,ut.height,0,Rt,et,ut.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,rt[0].width,rt[0].height,ut.depth);for(let mt=0,Ht=rt.length;mt<Ht;mt++)if(q=rt[mt],M.format!==vn)if(Rt!==null)if(dt){if(bt)if(M.layerUpdates.size>0){let _t=dl(q.width,q.height,M.format,M.type);for(let wt of M.layerUpdates){let Zt=q.data.subarray(wt*_t/q.data.BYTES_PER_ELEMENT,(wt+1)*_t/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,wt,q.width,q.height,1,Rt,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,q.width,q.height,ut.depth,Rt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,C,q.width,q.height,ut.depth,0,q.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,q.width,q.height,ut.depth,Rt,et,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,C,q.width,q.height,ut.depth,0,Rt,et,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{dt&&ft&&e.texStorage2D(i.TEXTURE_2D,kt,C,rt[0].width,rt[0].height);for(let mt=0,Ht=rt.length;mt<Ht;mt++)q=rt[mt],M.format!==vn?Rt!==null?dt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,q.width,q.height,Rt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,C,q.width,q.height,0,q.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?bt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,q.width,q.height,Rt,et,q.data):e.texImage2D(i.TEXTURE_2D,mt,C,q.width,q.height,0,Rt,et,q.data)}else if(M.isDataArrayTexture)if(dt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,ut.width,ut.height,ut.depth),bt)if(M.layerUpdates.size>0){let mt=dl(ut.width,ut.height,M.format,M.type);for(let Ht of M.layerUpdates){let _t=ut.data.subarray(Ht*mt/ut.data.BYTES_PER_ELEMENT,(Ht+1)*mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,ut.width,ut.height,1,Rt,et,_t)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Rt,et,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,ut.width,ut.height,ut.depth,0,Rt,et,ut.data);else if(M.isData3DTexture)dt?(ft&&e.texStorage3D(i.TEXTURE_3D,kt,C,ut.width,ut.height,ut.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Rt,et,ut.data)):e.texImage3D(i.TEXTURE_3D,0,C,ut.width,ut.height,ut.depth,0,Rt,et,ut.data);else if(M.isFramebufferTexture){if(ft)if(dt)e.texStorage2D(i.TEXTURE_2D,kt,C,ut.width,ut.height);else{let mt=ut.width,Ht=ut.height;for(let _t=0;_t<kt;_t++)e.texImage2D(i.TEXTURE_2D,_t,C,mt,Ht,0,Rt,et,null),mt>>=1,Ht>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==mt){mt.appendChild(ut),p.add(M),mt.onpaint=Zt=>{let ce=Zt.changedElements;for(let ue of p)ce.includes(ue.image)&&(ue.needsUpdate=!0)},mt.requestPaint();return}let Ht;try{Ht=mt.getElementImageDefaultSize(ut)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;mt.requestPaint();return}let _t=Math.ceil(Ht.width),wt=Math.ceil(Ht.height);if(_t===0||wt===0)return;(ft||P.__width!==_t||P.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_t,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=_t,P.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:_t,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(dt&&ft){let mt=qt(rt[0]);e.texStorage2D(i.TEXTURE_2D,kt,C,mt.width,mt.height)}for(let mt=0,Ht=rt.length;mt<Ht;mt++)q=rt[mt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Rt,et,q):e.texImage2D(i.TEXTURE_2D,mt,C,Rt,et,q);M.generateMipmaps=!1}else if(dt){if(ft){let mt=qt(ut);e.texStorage2D(i.TEXTURE_2D,kt,C,mt.width,mt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,et,ut)}else e.texImage2D(i.TEXTURE_2D,0,C,Rt,et,ut);L(M)&&M.mipmapsAutoUpdate===!0&&w(St),Et.__version=At.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function W(P,M,Q){if(M.image.length!==6)return;let St=X(P,M),gt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let At=n.get(gt);if(gt.version!==At.__version||St===!0){e.activeTexture(i.TEXTURE0+Q);let Et=le.getPrimaries(le.workingColorSpace),ht=M.colorSpace===Xn?null:le.getPrimaries(M.colorSpace),ut=M.colorSpace===Xn||Et===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Rt=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,C=[];for(let wt=0;wt<6;wt++)!Rt&&!et?C[wt]=v(M.image[wt],!0,s.maxCubemapSize):C[wt]=et?M.image[wt].image:M.image[wt],C[wt]=zt(M,C[wt]);let q=C[0],rt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),ft=T(M.internalFormat,rt,dt,M.normalized,M.colorSpace),bt=M.isVideoTexture!==!0,kt=At.__version===void 0||St===!0,mt=gt.dataReady,Ht=A(M,q);lt(i.TEXTURE_CUBE_MAP,M);let _t;if(M.isDepthTexture){if(ft=_(M.format===Pn,M.type),kt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,q.width,q.height,0,rt,dt,null)}else if(Rt){bt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ft,q.width,q.height);for(let wt=0;wt<6;wt++){_t=C[wt].mipmaps;for(let Zt=0;Zt<_t.length;Zt++){let ce=_t[Zt];M.format!==vn?rt!==null?bt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,0,0,ce.width,ce.height,rt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,ft,ce.width,ce.height,0,ce.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,0,0,ce.width,ce.height,rt,dt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,ft,ce.width,ce.height,0,rt,dt,ce.data)}}}else{if(_t=M.mipmaps,bt&&kt){_t.length>0&&Ht++;let wt=qt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ft,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(et){bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,C[wt].width,C[wt].height,rt,dt,C[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,C[wt].width,C[wt].height,0,rt,dt,C[wt].data);for(let Zt=0;Zt<_t.length;Zt++){let ue=_t[Zt].image[wt].image;bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,0,0,ue.width,ue.height,rt,dt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,ft,ue.width,ue.height,0,rt,dt,ue.data)}}else{bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,dt,C[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,rt,dt,C[wt]);for(let Zt=0;Zt<_t.length;Zt++){let ce=_t[Zt];bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,0,0,rt,dt,ce.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,ft,rt,dt,ce.image[wt])}}}L(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),At.__version=gt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ct(P,M,Q,St,gt,At){let Et=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),ut=T(Q.internalFormat,Et,ht,Q.normalized,Q.colorSpace),Rt=n.get(M),et=n.get(Q);if(et.__renderTarget=M,!Rt.__hasExternalTextures){let C=Math.max(1,M.width>>At),q=Math.max(1,M.height>>At);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,At,ut,C,q,M.depth,0,Et,ht,null):e.texImage2D(gt,At,ut,C,q,0,Et,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,et.__webglTexture,0,Ft(M)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,et.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(P,M,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let St=M.depthTexture,gt=St&&St.isDepthTexture?St.type:null,At=_(M.stencilBuffer,gt),Et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(M),At,M.width,M.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(M),At,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,At,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{let St=M.textures;for(let gt=0;gt<St.length;gt++){let At=St[gt],Et=r.convert(At.format,At.colorSpace),ht=r.convert(At.type),ut=T(At.internalFormat,Et,ht,At.normalized,At.colorSpace);yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(M),ut,M.width,M.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(P,M,Q){let St=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(M.depthTexture);gt.__renderTarget=M;let At=St?M.depthTexture.image[0]:M.depthTexture.image;(!gt.__webglTexture||At.width!==M.width||At.height!==M.height)&&(At.width=M.width,At.height=M.height,M.depthTexture.needsUpdate=!0),St?N(M.depthTexture,0):O(M.depthTexture,0);let Et=gt.__webglTexture,ht=Ft(M),ut=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Rt=M.depthTexture.format===Pn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Tn)yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ut,Et,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ut,Et,0);else if(M.depthTexture.format===Pn)yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ut,Et,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ut,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(P){let M=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let St=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),St){let gt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,St.removeEventListener("dispose",gt)};St.addEventListener("dispose",gt),M.__depthDisposeCallback=gt}M.__boundDepthTexture=St}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(Q)for(let St=0;St<6;St++)Mt(M.__webglFramebuffer[St],P,St);else P.texture.mipmaps.length>0?Mt(M.__webglFramebuffer[0],P,0):Mt(M.__webglFramebuffer,P,0);else if(Q){M.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[St]),M.__webglDepthbuffer[St]===void 0)M.__webglDepthbuffer[St]=i.createRenderbuffer(),Ot(M.__webglDepthbuffer[St],P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=M.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,At)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ot(M.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,M,Q){let St=n.get(P);M!==void 0&&ct(St.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&It(P)}function Tt(P){let M=P.texture,Q=n.get(P),St=n.get(M);P.addEventListener("dispose",V),U(P);let gt=P.textures,At=P.isWebGLCubeRenderTarget===!0,Et=gt.length>1;if(Et||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=M.version,a.memory.textures++),At){Q.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps.length>0){Q.__webglFramebuffer[ht]=[];for(let ut=0;ut<M.mipmaps.length;ut++)Q.__webglFramebuffer[ht][ut]=i.createFramebuffer()}else Q.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)Q.__webglFramebuffer[ht]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ht=0,ut=gt.length;ht<ut;ht++){let Rt=n.get(gt[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&yt(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let ut=gt[ht];Q.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht]);let Rt=r.convert(ut.format,ut.colorSpace),et=r.convert(ut.type),C=T(ut.internalFormat,Rt,et,ut.normalized,ut.colorSpace,P.isXRRenderTarget===!0),q=Ft(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),lt(i.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)ct(Q.__webglFramebuffer[ht][ut],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else ct(Q.__webglFramebuffer[ht],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);L(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let ht=0,ut=gt.length;ht<ut;ht++){let Rt=gt[ht],et=n.get(Rt),C=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(C=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,et.__webglTexture),lt(C,Rt),ct(Q.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+ht,C,0),L(Rt)&&w(C)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,St.__webglTexture),lt(ht,M),M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)ct(Q.__webglFramebuffer[ut],P,M,i.COLOR_ATTACHMENT0,ht,ut);else ct(Q.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ht,0);L(M)?w(ht):M.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&It(P)}function B(P){let M=P.textures;for(let Q=0,St=M.length;Q<St;Q++){let gt=M[Q];if(L(gt)&&gt.mipmapsAutoUpdate===!0){let At=E(P),Et=n.get(gt).__webglTexture;e.bindTexture(At,Et),w(At),e.unbindTexture()}}}let Gt=[];function Pt(P){if(P.samples>0){if(yt(P)===!1){let M=P.textures,Q=P.width,St=P.height,gt=i.COLOR_BUFFER_BIT,At=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),ht=M.length>1;if(ht)for(let Rt=0;Rt<M.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Rt=0;Rt<M.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Rt]);let et=n.get(M[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,Q,St,0,0,Q,St,gt,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Gt.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<M.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Rt]);let et=n.get(M[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ft(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Kt(P){let M=a.render.frame;c.get(P)!==M&&(c.set(P,M),P.update())}function zt(P,M){let Q=P.colorSpace,St=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==as&&Q!==Xn&&(le.getTransfer(Q)===fe?(St!==vn||gt!==Ye)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Q)),M}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Jt,this.resetTextureUnits=pt,this.getTextureUnits=Ct,this.setTextureUnits=Nt,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=b,this.setTextureCube=N,this.rebindTextures=Bt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=yt,this.dispose=nt}function R0(i,t){function e(n,s=Xn){let r,a=le.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ko)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===Jo)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===jo)return i.ALPHA;if(n===tl)return i.RGB;if(n===vn)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Pn)return i.DEPTH_STENCIL;if(n===aa)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===la)return i.RG_INTEGER;if(n===ca)return i.RGBA_INTEGER;if(n===Ns||n===Fs||n===Us||n===Os)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===Bs||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_a)return r.COMPRESSED_R11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bs)return r.COMPRESSED_RG11_EAC;if(n===va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Aa||n===Ea||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Fa||n===Ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===Ba||n===zs||n===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:I0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends An{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,p=null,f=null,m=null,u=null,y=typeof XRWebGLBinding<"u",g=new El,d={},v=e.getContextAttributes(),L=null,w=null,E=[],T=[],_=new ie,A=null,U=null,D=new ze;D.viewport=new ve;let G=new ze;G.viewport=new ve;let V=[D,G],R=new ta,Y=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let O=E[I];return O===void 0&&(O=new Gi,E[I]=O),O.getTargetRaySpace()},this.getControllerGrip=function(I){let O=E[I];return O===void 0&&(O=new Gi,E[I]=O),O.getGripSpace()},this.getHand=function(I){let O=E[I];return O===void 0&&(O=new Gi,E[I]=O),O.getHandSpace()};function ot(I){let O=T.indexOf(I.inputSource);if(O===-1)return;let F=E[O];F!==void 0&&(F.update(I.inputSource,I.frame,h||a),F.dispatchEvent({type:I.type,data:I.inputSource}))}function K(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",at);for(let I=0;I<E.length;I++){let O=T[I];O!==null&&(T[I]=null,E[I].disconnect(O))}Y=null,nt=null,g.reset();for(let I in d)delete d[I];if(t.setRenderTarget(L),m=null,f=null,p=null,s=null,w=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),U!==null){let I=U.camera;I.fov=U.fov,I.zoom=U.zoom,I.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(I){h=I},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",K),s.addEventListener("inputsourceschange",at),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,b=null,N=null;v.depth&&(N=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=v.stencil?Pn:Tn,b=v.stencil?Mi:_n);let k={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(k),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Qe(f.textureWidth,f.textureHeight,{format:vn,type:Ye,depthTexture:new Vn(f.textureWidth,f.textureHeight,b,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let F={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Qe(m.framebufferWidth,m.framebufferHeight,{format:vn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at(I){for(let O=0;O<I.removed.length;O++){let F=I.removed[O],b=T.indexOf(F);b>=0&&(T[b]=null,E[b].disconnect(F))}for(let O=0;O<I.added.length;O++){let F=I.added[O],b=T.indexOf(F);if(b===-1){for(let k=0;k<E.length;k++)if(k>=T.length){T.push(F),b=k;break}else if(T[k]===null){T[k]=F,b=k;break}if(b===-1)break}let N=E[b];N&&N.connect(F)}}function it(I,O){O===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(O.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let O=I.near,F=I.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(F=g.depthFar)),R.near=G.near=D.near=O,R.far=G.far=D.far=F,(Y!==R.near||nt!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),Y=R.near,nt=R.far),R.layers.mask=I.layers.mask|6,D.layers.mask=R.layers.mask&-5,G.layers.mask=R.layers.mask&-3;let b=I.parent,N=R.cameras;it(R,b);for(let k=0;k<N.length;k++)it(N[k],b);R.projectionMatrix.copy(D.projectionMatrix),R.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&I.isPerspectiveCamera&&(U={camera:I,fov:I.fov,zoom:I.zoom}),pt(I,R,b)};function pt(I,O,F){F===null?I.matrix.copy(O.matrixWorld):(I.matrix.copy(F.matrixWorld),I.matrix.invert(),I.matrix.multiply(O.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Dr*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(I){l=I,f!==null&&(f.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(I){return d[I]};let Ct=null;function Nt(I,O){if(c=O.getViewerPose(h||a),u=O,c!==null){let F=c.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let b=!1;F.length!==R.cameras.length&&(R.cameras.length=0,b=!0);for(let Z=0;Z<F.length;Z++){let lt=F[Z],X=null;if(m!==null)X=m.getViewport(lt);else{let xt=p.getViewSubImage(f,lt);X=xt.viewport,Z===0&&(t.setRenderTargetTextures(w,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(w))}let $=V[Z];$===void 0&&($=new ze,$.layers.enable(Z),$.viewport=new ve,V[Z]=$),$.matrix.fromArray(lt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(lt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(X.x,X.y,X.width,X.height),Z===0&&(R.matrix.copy($.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),b===!0&&R.cameras.push($)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Z=p.getDepthInformation(F[0]);Z&&Z.isValid&&Z.texture&&g.init(Z,s.renderState)}if(N&&N.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let Z=0;Z<F.length;Z++){let lt=F[Z].camera;if(lt){let X=d[lt];X||(X=new ys,d[lt]=X);let $=p.getCameraImage(lt);X.sourceTexture=$}}}}for(let F=0;F<E.length;F++){let b=T[F],N=E[F];b!==null&&N!==void 0&&N.update(b,O,h||a)}Ct&&Ct(I,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),u=null}let Jt=new Ch;Jt.setAnimationLoop(Nt),this.setAnimationLoop=function(I){Ct=I},this.dispose=function(){}}},L0=new pe,Bh=new ee;Bh.set(-1,0,0,0,1,0,0,0,1);function D0(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,cl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,v,L,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),p(g,d)):d.isMeshPhongMaterial?(r(g,d),c(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,w)):d.isMeshMatcapMaterial?(r(g,d),u(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,v,L):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===He&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===He&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d),L=v.envMap,w=v.envMapRotation;L&&(g.envMap.value=L,g.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(w)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bh),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,L){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=L*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===He&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N0(i,t,e,n){let s={},r={};function a(v,L){let w=L.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,L){let w=s[v.id];w===void 0&&(u(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",g));let E=L.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(h(v),r[v.id]=T)}function l(v){let L=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function h(v){let L=s[v.id],w=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let T=0,_=w.length;T<_;T++){let A=w[T];if(Array.isArray(A))for(let U=0,D=A.length;U<D;U++)c(A[U],T,U,E);else c(A,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,L,w,E){if(f(v,L,w,E)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let U=0;U<_.length;U++){let D=_[U],G=y(D,!0);p(D,v.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function p(v,L,w){typeof v=="number"||typeof v=="boolean"?L[w]=v:v.isMatrix3?(L[w]=v.elements[0],L[w+1]=v.elements[1],L[w+2]=v.elements[2],L[w+3]=0,L[w+4]=v.elements[3],L[w+5]=v.elements[4],L[w+6]=v.elements[5],L[w+7]=0,L[w+8]=v.elements[6],L[w+9]=v.elements[7],L[w+10]=v.elements[8],L[w+11]=0):ArrayBuffer.isView(v)?L.set(v.subarray(0,L.length-w),w):v.toArray(L,w)}function f(v,L,w,E){let T=v.value,_=L+"_"+w;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let A=E[_],U=!1;for(let D=0;D<T.length;D++)m(T[D],A,D)===!0&&(U=!0);return U}return m(T,E,_)}function m(v,L,w){if(L[w]===void 0)return typeof v=="number"||typeof v=="boolean"?L[w]=v:ArrayBuffer.isView(v)?L[w]=v.slice():L[w]=v.clone(),!0;{let E=L[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return L[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function u(v){let L=v.uniforms,w=0,E=16;for(let _=0,A=L.length;_<A;_++){let U=Array.isArray(L[_])?L[_]:[L[_]];for(let D=0,G=U.length;D<G;D++){let V=U[D],R=Array.isArray(V.value)?V.value:[V.value],Y=Array.isArray(L[_])||Array.isArray(V.value),nt=w;for(let K=0,at=R.length;K<at;K++){let it=R[K],pt=y(it,Y),Ct=w%E,Nt=Ct%pt.boundary,Jt=Ct+Nt;w+=Nt,Jt!==0&&E-Jt<pt.storage&&(w+=E-Jt),K===0&&(nt=w),w+=pt.storage}let ot=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ot((w-nt)/Float32Array.BYTES_PER_ELEMENT),V.__offset=nt}}let T=w%E;return T>0&&(w+=E-T),v.__size=w,v.__cache={},this}function y(v,L){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),L===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){let L=v.target;L.removeEventListener("dispose",g),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:d}}var F0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function U0(){return Ln===null&&(Ln=new ms(F0,16,16,oi,xn),Ln.name="DFG_LUT",Ln.minFilter=ke,Ln.magFilter=ke,Ln.wrapS=bn,Ln.wrapT=bn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var Ya=class{constructor(t={}){let{canvas:e=jc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Ye}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let y=m,g=new Set([ca,la,oa]),d=new Set([Ye,_n,Zi,Mi,sa,ra]),v=new Uint32Array(4),L=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,_=[],A=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,V=null,R=null,Y=null,nt=null;this._outputColorSpace=Be;let ot=0,K=0,at=null,it=-1,pt=null,Ct=new ve,Nt=new ve,Jt=null,I=new ne(0),O=0,F=e.width,b=e.height,N=1,k=null,z=null,Z=new ve(0,0,F,b),lt=new ve(0,0,F,b),X=!1,$=new ti,xt=new Br,vt=!1,W=!1,ct=new pe,Ot=new J,Mt=new ve,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Tt(){return at===null?N:1}let B=n;function Gt(S,H){return e.getContext(S,H)}let Pt,Ft,yt,Kt,zt,qt,P,M,Q,St,gt,At,Et,ht,ut,Rt,et,C,q,rt,dt,ft,bt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){let H="webgl2";if(B=Gt(H,S),B===null)throw Gt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Qt("WebGLRenderer: "+S.message),S}function kt(){Pt=new Yp(B),Pt.init(),dt=new R0(B,Pt),Ft=new Up(B,Pt,t,dt),yt=new E0(B,Pt),Ft.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),R=B.createFramebuffer(),Y=B.createFramebuffer(),nt=B.createFramebuffer(),Kt=new Jp(B),zt=new f0,qt=new C0(B,Pt,yt,zt,Ft,dt,Kt),P=new qp(D),M=new Zu(B),ft=new Np(B,M),Q=new Zp(B,M,Kt,ft),St=new Qp(B,Q,M,ft,Kt),C=new Kp(B,Ft,qt),ut=new Op(zt),gt=new d0(D,P,Pt,Ft,ft,ut),At=new D0(D,zt),Et=new m0,ht=new M0(Pt),et=new Dp(D,P,yt,St,u,l),Rt=new A0(D,St,Ft),bt=new N0(B,Kt,Ft,yt),q=new Fp(B,Pt,Kt),rt=new $p(B,Pt,Kt),Kt.programs=gt.programs,D.capabilities=Ft,D.extensions=Pt,D.properties=zt,D.renderLists=Et,D.shadowMap=Rt,D.state=yt,D.info=Kt}y!==Ye&&(U=new tm(y,e.width,e.height,o,s,r));let mt=new Cl(D,B);this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=Pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(S){S===void 0||S===N||(N=S,this.setSize(F,b,!1))},this.getSize=function(S){return S.set(F,b)},this.setSize=function(S,H,st=!0){if(mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=S,b=H,e.width=Math.floor(S*N),e.height=Math.floor(H*N),st===!0&&(e.style.width=S+"px",e.style.height=H+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(F*N,b*N).floor()},this.setDrawingBufferSize=function(S,H,st){F=S,b=H,N=st,e.width=Math.floor(S*st),e.height=Math.floor(H*st),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,S,H)},this.setEffects=function(S){if(y===Ye){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let H=0;H<S.length;H++)if(S[H].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Ct)},this.getViewport=function(S){return S.copy(Z)},this.setViewport=function(S,H,st,j){S.isVector4?Z.set(S.x,S.y,S.z,S.w):Z.set(S,H,st,j),yt.viewport(Ct.copy(Z).multiplyScalar(Tt()).round())},this.getScissor=function(S){return S.copy(lt)},this.setScissor=function(S,H,st,j){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,H,st,j),yt.scissor(Nt.copy(lt).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(S){yt.setScissorTest(X=S)},this.setOpaqueSort=function(S){k=S},this.setTransparentSort=function(S){z=S},this.getClearColor=function(S){return S.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(S=!0,H=!0,st=!0){let j=0;if(S){let tt=!1;if(at!==null){let Lt=at.texture.format;tt=g.has(Lt)}if(tt){let Lt=at.texture.type,Wt=d.has(Lt),Dt=et.getClearColor(),Vt=et.getClearAlpha(),$t=Dt.r,te=Dt.g,oe=Dt.b;Wt?(v[0]=$t,v[1]=te,v[2]=oe,v[3]=Vt,B.clearBufferuiv(B.COLOR,0,v)):(L[0]=$t,L[1]=te,L[2]=oe,L[3]=Vt,B.clearBufferiv(B.COLOR,0,L))}else j|=B.COLOR_BUFFER_BIT}H&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),V=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),U!==null&&U.dispose(),et.dispose(),Et.dispose(),ht.dispose(),qt.dispose(),zt.dispose(),P.dispose(),St.dispose(),Q.dispose(),ft.dispose(),bt.dispose(),gt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Nl),mt.removeEventListener("sessionend",Fl),ci.stop()};function Ht(S){S.preventDefault(),al("WebGLRenderer: Context Lost."),G=!0}function _t(){al("WebGLRenderer: Context Restored."),G=!1;let S=Kt.autoReset,H=Rt.enabled,st=Rt.autoUpdate,j=Rt.needsUpdate,tt=Rt.type;kt(),Kt.autoReset=S,Rt.enabled=H,Rt.autoUpdate=st,Rt.needsUpdate=j,Rt.type=tt}function wt(S){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Zt(S){let H=S.target;H.removeEventListener("dispose",Zt),ce(H)}function ce(S){ue(S),zt.remove(S)}function ue(S){let H=zt.get(S).programs;H!==void 0&&(H.forEach(function(st){gt.releaseProgram(st)}),(S.isShaderMaterial||S.isNodeMaterial)&&gt.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,st,j,tt,Lt){H===null&&(H=It);let Wt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Dt=su(S,H,st,j,tt);yt.setMaterial(j,Wt);let Vt=st.index,$t=1;if(j.wireframe===!0){if(Vt=Q.getWireframeAttribute(st),Vt===void 0)return;$t=2}let te=st.drawRange,oe=st.attributes.position,Yt=te.start*$t,re=(te.start+te.count)*$t;Lt!==null&&(Yt=Math.max(Yt,Lt.start*$t),re=Math.min(re,(Lt.start+Lt.count)*$t)),Vt!==null?(Yt=Math.max(Yt,0),re=Math.min(re,Vt.count)):oe!=null&&(Yt=Math.max(Yt,0),re=Math.min(re,oe.count));let Te=re-Yt;if(Te<0||Te===1/0)return;ft.setup(tt,j,Dt,st,Vt);let xe,_e=q;if(Vt!==null&&(xe=M.get(Vt),_e=rt,_e.setIndex(xe)),tt.isMesh)j.wireframe===!0?(yt.setLineWidth(j.wireframeLinewidth*Tt()),_e.setMode(B.LINES)):_e.setMode(B.TRIANGLES);else if(tt.isLine){let Le=j.linewidth;Le===void 0&&(Le=1),yt.setLineWidth(Le*Tt()),tt.isLineSegments?_e.setMode(B.LINES):tt.isLineLoop?_e.setMode(B.LINE_LOOP):_e.setMode(B.LINE_STRIP)}else tt.isPoints?_e.setMode(B.POINTS):tt.isSprite&&_e.setMode(B.TRIANGLES);if(tt.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))_e.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Le=tt._multiDrawStarts,Xt=tt._multiDrawCounts,Oe=tt._multiDrawCount,de=Vt?M.get(Vt).bytesPerElement:1,hi=zt.get(j).currentProgram.getUniforms();for(let De=0;De<Oe;De++)hi.setValue(B,"_gl_DrawID",De),_e.render(Le[De]/de,Xt[De])}else if(tt.isInstancedMesh)_e.renderInstances(Yt,Te,tt.count);else if(st.isInstancedBufferGeometry){let Le=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Xt=Math.min(st.instanceCount,Le);_e.renderInstances(Yt,Te,Xt)}else _e.render(Yt,Te)};function $e(S,H,st,j){V!==null&&S.isNodeMaterial&&V.setObject(j,S),vt===!0&&ut.setState(S,st,!1),S.transparent===!0&&S.side===Rn&&S.forceSinglePass===!1?(S.side=He,S.needsUpdate=!0,Qi(S,H,j),S.side=ri,S.needsUpdate=!0,Qi(S,H,j),S.side=Rn):Qi(S,H,j)}this.compile=function(S,H,st=null){st===null&&(st=S),V!==null&&V.renderStart(S,H,st),T=ht.get(st),T.init(H),A.push(T),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(H.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),S!==st&&S.traverseVisible(function(tt){tt.isLight&&tt.layers.test(H.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),W=this.localClippingEnabled,vt=ut.init(this.clippingPlanes,W),vt===!0&&ut.setGlobalState(this.clippingPlanes,H),V!==null&&Rt.render(T.state.shadowsArray,st,H);let j=new Set;return S.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Lt=tt.material;if(Lt)if(Array.isArray(Lt))for(let Wt=0;Wt<Lt.length;Wt++){let Dt=Lt[Wt];$e(Dt,st,H,tt),j.add(Dt)}else $e(Lt,st,H,tt),j.add(Lt)}),T=A.pop(),V!==null&&V.renderEnd(),j},this.compileAsync=function(S,H,st=null){let j=this.compile(S,H,st);return new Promise(tt=>{function Lt(){if(j.forEach(function(Wt){let Vt=zt.get(Wt).currentProgram;(Vt===void 0||Vt.isReady())&&j.delete(Wt)}),j.size===0){tt(S);return}setTimeout(Lt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let qn=null;function nu(S){qn&&qn(S)}function Nl(){ci.stop()}function Fl(){ci.start()}let ci=new Ch;ci.setAnimationLoop(nu),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){qn=S,mt.setAnimationLoop(S),S===null?ci.stop():ci.start()},mt.addEventListener("sessionstart",Nl),mt.addEventListener("sessionend",Fl),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(S,H);let st=mt.enabled===!0&&mt.isPresenting===!0,j=U!==null&&(at===null||st)&&U.begin(D,at);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,H,at),T=ht.get(S,A.length),T.init(H),T.state.textureUnits=qt.getTextureUnits(),A.push(T),ct.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?xt.setFromArrayCamera(H):$.setFromProjectionMatrix(ct,rn,H.reversedDepth),W=this.localClippingEnabled,vt=ut.init(this.clippingPlanes,W),E=Et.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Wt=D.xr.getDepthSensingMesh();Wt!==null&&Qa(Wt,H,-1/0,D.sortObjects)}Qa(S,H,0,D.sortObjects),E.finish(),V!==null&&V.updateLights(T.state.lightsArray),D.sortObjects===!0&&E.sort(k,z),Bt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Bt&&et.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ut.beginShadows();let tt=T.state.shadowsArray;if(Rt.render(tt,S,H),vt===!0&&ut.endShadows(),(j&&U.hasRenderPass())===!1){let Wt=E.opaque,Dt=E.transmissive;if(T.setupLights(),H.isArrayCamera){let Vt=H.cameras;if(Dt.length>0)for(let $t=0,te=Vt.length;$t<te;$t++){let oe=Vt[$t];Ol(Wt,Dt,S,oe)}Bt&&et.render(S);for(let $t=0,te=Vt.length;$t<te;$t++){let oe=Vt[$t];Ul(E,S,oe,oe.viewport)}}else Dt.length>0&&Ol(Wt,Dt,S,H),Bt&&et.render(S),Ul(E,S,H)}at!==null&&K===0&&(qt.updateMultisampleRenderTarget(at),qt.updateRenderTargetMipmap(at)),j&&U.end(D),S.isScene===!0&&S.onAfterRender(D,S,H),ft.resetDefaultState(),it=-1,pt=null,A.pop(),A.length>0?(T=A[A.length-1],qt.setTextureUnits(T.state.textureUnits),vt===!0&&ut.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,V!==null&&V.renderEnd()};function Qa(S,H,st,j){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)st=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Wt=H.isArrayCamera?xt:$;if(!S.frustumCulled||S.intersectsFrustum(Wt)){j&&Mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ct);let Dt=St.update(S),Vt=S.material;Vt.visible&&E.push(S,Dt,Vt,st,Mt.z,null,H)}}else if(S.isMesh||S.isLine||S.isPoints){let Wt=H.isArrayCamera?xt:$;if(!S.frustumCulled||S.intersectsFrustum(Wt)){let Dt=St.update(S),Vt=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Mt.copy(S.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Mt.copy(Dt.boundingSphere.center)),Mt.applyMatrix4(S.matrixWorld).applyMatrix4(ct)),Array.isArray(Vt)){let $t=Dt.groups;for(let te=0,oe=$t.length;te<oe;te++){let Yt=$t[te],re=Vt[Yt.materialIndex];re&&re.visible&&E.push(S,Dt,re,st,Mt.z,Yt,H)}}else Vt.visible&&E.push(S,Dt,Vt,st,Mt.z,null,H)}}}let Lt=S.children;for(let Wt=0,Dt=Lt.length;Wt<Dt;Wt++)Qa(Lt[Wt],H,st,j)}function Ul(S,H,st,j){let{opaque:tt,transmissive:Lt,transparent:Wt}=S;T.setupLightsView(st),vt===!0&&ut.setGlobalState(D.clippingPlanes,st),j&&yt.viewport(Ct.copy(j)),tt.length>0&&Ys(tt,H,st),Lt.length>0&&Ys(Lt,H,st),Wt.length>0&&Ys(Wt,H,st),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ol(S,H,st,j){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Yt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Qe(1,1,{generateMipmaps:!0,type:Yt?xn:Ye,minFilter:yi,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Lt=T.state.transmissionRenderTarget[j.id],Wt=j.viewport||Ct;Lt.setSize(Wt.z*D.transmissionResolutionScale,Wt.w*D.transmissionResolutionScale);let Dt=D.getRenderTarget(),Vt=D.getActiveCubeFace(),$t=D.getActiveMipmapLevel();D.setRenderTarget(Lt),D.getClearColor(I),O=D.getClearAlpha(),O<1&&D.setClearColor(16777215,.5),D.clear(),Bt&&et.render(st);let te=D.toneMapping;D.toneMapping=In;let oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),vt===!0&&ut.setGlobalState(D.clippingPlanes,j),Ys(S,st,j),qt.updateMultisampleRenderTarget(Lt),qt.updateRenderTargetMipmap(Lt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let re=0,Te=H.length;re<Te;re++){let xe=H[re],{object:_e,geometry:Le,material:Xt,group:Oe}=xe;if(Xt.side===Rn&&_e.layers.test(j.layers)){let de=Xt.side;Xt.side=He,Xt.needsUpdate=!0,Bl(_e,st,j,Le,Xt,Oe),Xt.side=de,Xt.needsUpdate=!0,Yt=!0}}Yt===!0&&(qt.updateMultisampleRenderTarget(Lt),qt.updateRenderTargetMipmap(Lt))}D.setRenderTarget(Dt,Vt,$t),D.setClearColor(I,O),oe!==void 0&&(j.viewport=oe),D.toneMapping=te}function Ys(S,H,st){let j=H.isScene===!0?H.overrideMaterial:null;for(let tt=0,Lt=S.length;tt<Lt;tt++){let Wt=S[tt],{object:Dt,geometry:Vt,group:$t}=Wt,te=Wt.material;te.allowOverride===!0&&j!==null&&(te=j),Dt.layers.test(st.layers)&&Bl(Dt,H,st,Vt,te,$t)}}function Bl(S,H,st,j,tt,Lt){V!==null&&tt.isNodeMaterial&&V.setObject(S,tt),S.onBeforeRender(D,H,st,j,tt,Lt),S.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),tt.onBeforeRender(D,H,st,j,S,Lt),tt.transparent===!0&&tt.side===Rn&&tt.forceSinglePass===!1?(tt.side=He,tt.needsUpdate=!0,D.renderBufferDirect(st,H,j,tt,S,Lt),tt.side=ri,tt.needsUpdate=!0,D.renderBufferDirect(st,H,j,tt,S,Lt),tt.side=Rn):D.renderBufferDirect(st,H,j,tt,S,Lt),S.onAfterRender(D,H,st,j,tt,Lt)}function zl(S){let H=0;for(let st of S)st.texture!==null&&H++;return H}function Qi(S,H,st){H.isScene!==!0&&(H=It);let j=zt.get(S),tt=T.state.lights,Lt=T.state.shadowsArray,Wt=tt.state.version,Dt=gt.getParameters(S,tt.state,Lt,H,st,T.state.lightProbeGridArray),Vt=gt.getProgramCacheKey(Dt),$t=j.programs;j.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let te=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;j.envMap=P.get(S.envMap||j.environment,te),j.envMapRotation=j.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,$t===void 0&&(S.addEventListener("dispose",Zt),$t=new Map,j.programs=$t,j.programVariants=new Map);let oe=$t.get(Vt);if(oe!==void 0){if(j.currentProgram===oe&&j.lightsStateVersion===Wt)return Vl(S,Dt),oe}else Dt.uniforms=gt.getUniforms(S),V!==null&&S.isNodeMaterial&&V.build(S,st,Dt),S.onBeforeCompile(Dt,D),oe=gt.acquireProgram(Dt,Vt),$t.set(Vt,oe),j.uniforms=Dt.uniforms;let Yt=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Yt.clippingPlanes=ut.uniform),Vl(S,Dt),j.needsLights=au(S),j.lightsStateVersion=Wt,j.needsLights&&(Yt.ambientLightColor.value=tt.state.ambient,Yt.sunLights.value=tt.state.sun,Yt.sunLightShadows.value=tt.state.sunShadow,Yt.directionalLights.value=tt.state.directional,Yt.directionalLightShadows.value=tt.state.directionalShadow,Yt.spotLights.value=tt.state.spot,Yt.spotLightShadows.value=tt.state.spotShadow,Yt.rectAreaLights.value=tt.state.rectArea,Yt.ltc_1.value=tt.state.rectAreaLTC1,Yt.ltc_2.value=tt.state.rectAreaLTC2,Yt.pointLights.value=tt.state.point,Yt.pointLightShadows.value=tt.state.pointShadow,Yt.hemisphereLights.value=tt.state.hemi,Yt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Yt.sunShadowCascade.value=tt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=tt.state.spotLightMatrix,Yt.spotLightMap.value=tt.state.spotLightMap,Yt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=zl(T.state.lightProbeGridArray),j.currentProgram=oe,j.uniformsList=null,oe}function iu(S,H,st,j,tt){let Lt=zt.get(S),Wt=Lt.currentProgram.id+","+j+","+tt,Dt=Lt.programVariants.get(Wt);return Dt===void 0?(Dt=Qi(S,H,st),Lt.programVariants.set(Wt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=j,Lt.toneMapping=tt),Dt}function kl(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=$i.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function Vl(S,H){let st=zt.get(S);st.outputColorSpace=H.outputColorSpace,st.batching=H.batching,st.batchingColor=H.batchingColor,st.instancing=H.instancing,st.instancingColor=H.instancingColor,st.instancingMorph=H.instancingMorph,st.skinning=H.skinning,st.morphTargets=H.morphTargets,st.morphNormals=H.morphNormals,st.morphColors=H.morphColors,st.morphTargetsCount=H.morphTargetsCount,st.numClippingPlanes=H.numClippingPlanes,st.numIntersection=H.numClipIntersection,st.vertexAlphas=H.vertexAlphas,st.vertexTangents=H.vertexTangents,st.toneMapping=H.toneMapping}function su(S,H,st,j,tt){H.isScene!==!0&&(H=It),qt.resetTextureUnits();let Lt=H.fog,Wt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,Dt=at===null?D.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:le.workingColorSpace,Vt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,$t=P.get(j.envMap||Wt,Vt),te=j.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,oe=!!st.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!st.morphAttributes.position,re=!!st.morphAttributes.normal,Te=!!st.morphAttributes.color,xe=In;j.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(xe=D.toneMapping);let _e=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Le=_e!==void 0?_e.length:0,Xt=zt.get(j),Oe=T.state.lights;if(vt===!0&&(W===!0||S!==pt)){let Me=S===pt&&j.id===it;ut.setState(j,S,Me)}let de=!1,hi=!1;j.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Oe.state.version||tt.isBatchedMesh&&Xt.batching===!1||!tt.isBatchedMesh&&Xt.batching===!0||tt.isBatchedMesh&&Xt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Xt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Xt.instancing===!1||!tt.isInstancedMesh&&Xt.instancing===!0||tt.isSkinnedMesh&&Xt.skinning===!1||!tt.isSkinnedMesh&&Xt.skinning===!0||tt.isInstancedMesh&&Xt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Xt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Xt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Xt.instancingMorph===!1&&tt.morphTexture!==null||Xt.envMap!==$t||j.fog===!0&&Xt.fog!==Lt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ut.numPlanes||Xt.numIntersection!==ut.numIntersection)||Xt.vertexAlphas!==te||Xt.vertexTangents!==oe||Xt.morphTargets!==Yt||Xt.morphNormals!==re||Xt.morphColors!==Te||Xt.morphTargetsCount!==Le||Xt.numLightProbeGrids!==zl(T.state.lightProbeGridArray)?de=!0:(Xt.outputColorSpace!==Dt||Xt.toneMapping!==xe)&&(hi=!0):(de=!0,Xt.__version=j.version);let De=Xt.currentProgram;(de===!0||hi===!0)&&(De=hi===!0?iu(j,H,tt,Dt,xe):Qi(j,H,tt),V&&j.isNodeMaterial&&V.onUpdateProgram(j,De,Xt));let Zs=!1,Yn=!1,ui=!1,he=De.getUniforms(),Ie=Xt.uniforms;if(yt.useProgram(De.program)&&(Zs=!0,Yn=!0,ui=!0),j.id!==it&&(it=j.id,Yn=!0),Zs||pt!==S){yt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(B,"projectionMatrix",S.projectionMatrix),he.setValue(B,"viewMatrix",S.matrixWorldInverse);let Ee=he.map.cameraPosition;Ee!==void 0&&Ee.setValue(B,Ot.setFromMatrixPosition(S.matrixWorld)),Ft.logarithmicDepthBuffer&&he.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&he.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),pt!==S&&(pt=S,Yn=!0,ui=!0)}if(Xt.needsLights&&(Oe.state.sunShadowMap.length>0&&he.setValue(B,"sunShadowMap",Oe.state.sunShadowMap,qt),Oe.state.directionalShadowMap.length>0&&he.setValue(B,"directionalShadowMap",Oe.state.directionalShadowMap,qt),Oe.state.spotShadowMap.length>0&&he.setValue(B,"spotShadowMap",Oe.state.spotShadowMap,qt),Oe.state.pointShadowMap.length>0&&he.setValue(B,"pointShadowMap",Oe.state.pointShadowMap,qt)),tt.isSkinnedMesh){he.setOptional(B,tt,"bindMatrix"),he.setOptional(B,tt,"bindMatrixInverse");let Me=tt.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),he.setValue(B,"boneTexture",Me.boneTexture,qt))}tt.isBatchedMesh&&(he.setOptional(B,tt,"batchingTexture"),he.setValue(B,"batchingTexture",tt._matricesTexture,qt),he.setOptional(B,tt,"batchingIdTexture"),he.setValue(B,"batchingIdTexture",tt._indirectTexture,qt),he.setOptional(B,tt,"batchingColorTexture"),tt._colorsTexture!==null&&he.setValue(B,"batchingColorTexture",tt._colorsTexture,qt));let ln=st.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&C.update(tt,st,De),(Yn||Xt.receiveShadow!==tt.receiveShadow)&&(Xt.receiveShadow=tt.receiveShadow,he.setValue(B,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(Ie.envMapIntensity.value=H.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=U0()),Yn){if(he.setValue(B,"toneMappingExposure",D.toneMappingExposure),Xt.needsLights&&ru(Ie,ui),Lt&&j.fog===!0&&At.refreshFogUniforms(Ie,Lt),At.refreshMaterialUniforms(Ie,j,N,b,T.state.transmissionRenderTarget[S.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Me=w,Ee=0;for(let yn of T.state.lightProbeGridArray)yn.texture!==null&&(Me.textures[Ee]=yn.texture,Me.min[Ee]=yn.boundingBox.min,Me.max[Ee]=yn.boundingBox.max,Me.resolution[Ee]=yn.resolution,Me.intensity[Ee]=yn.intensity,Ee++);for(let yn in Me)Me[yn].length=Ee;Ie.probesSH.value=Me.textures,Ie.probesMin.value=Me.min,Ie.probesMax.value=Me.max,Ie.probesResolution.value=Me.resolution,Ie.probesIntensity.value=Me.intensity}$i.upload(B,kl(Xt),Ie,qt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&($i.upload(B,kl(Xt),Ie,qt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&he.setValue(B,"center",tt.center),he.setValue(B,"modelViewMatrix",tt.modelViewMatrix),he.setValue(B,"normalMatrix",tt.normalMatrix),he.setValue(B,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Me=j.uniformsGroups;for(let Ee=0,yn=Me.length;Ee<yn;Ee++){let Hl=Me[Ee];bt.update(Hl,De),bt.bind(Hl,De)}}return De}function ru(S,H){S.ambientLightColor.needsUpdate=H,S.sunLights.needsUpdate=H,S.sunLightShadows.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function au(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(S,H,st){let j=zt.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),zt.get(S.texture).__webglTexture=H,zt.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:st,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,H){let st=zt.get(S);st.__webglFramebuffer=H,st.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,st=0){at=S,ot=H,K=st;let j=null,tt=!1,Lt=!1;if(S){let Dt=zt.get(S);if(Dt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,Dt.__webglFramebuffer),Ct.copy(S.viewport),Nt.copy(S.scissor),Jt=S.scissorTest,yt.viewport(Ct),yt.scissor(Nt),yt.setScissorTest(Jt),it=-1;return}else if(Dt.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(Dt.__hasExternalTextures)qt.rebindTextures(S,zt.get(S.texture).__webglTexture,zt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let te=S.depthTexture;if(Dt.__boundDepthTexture!==te){if(te!==null&&zt.has(te)&&(S.width!==te.image.width||S.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}let Vt=S.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Lt=!0);let $t=zt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[H])?j=$t[H][st]:j=$t[H],tt=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?j=zt.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?j=$t[st]:j=$t,Ct.copy(S.viewport),Nt.copy(S.scissor),Jt=S.scissorTest}else Ct.copy(Z).multiplyScalar(N).round(),Nt.copy(lt).multiplyScalar(N).round(),Jt=X;if(st!==0&&(j=R),yt.bindFramebuffer(B.FRAMEBUFFER,j)&&yt.drawBuffers(S,j),yt.viewport(Ct),yt.scissor(Nt),yt.setScissorTest(Jt),tt){let Dt=zt.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,st)}else if(Lt){let Dt=H;for(let Vt=0;Vt<S.textures.length;Vt++){let $t=zt.get(S.textures[Vt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Vt,$t.__webglTexture,st,Dt)}}else if(S!==null&&st!==0){let Dt=zt.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dt.__webglTexture,st)}it=-1};function Gl(S){let H=zt.get(S);return(H.__readFormat!==S.format||H.__readType!==S.type)&&(H.__readFormat=S.format,H.__readType=S.type,H.__formatReadable=Ft.textureFormatReadable(S.format),H.__typeReadable=Ft.textureTypeReadable(S.type)),H}this.readRenderTargetPixels=function(S,H,st,j,tt,Lt,Wt,Dt=0){if(!(S&&S.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Vt=Vt[Wt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){let $t=yt.getBoundFramebuffer(B.READ_FRAMEBUFFER);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt);try{let te=S.textures[Dt],oe=te.format,Yt=te.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt);let re=Gl(te);if(re.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-j&&st>=0&&st<=S.height-tt&&B.readPixels(H,st,j,tt,dt.convert(oe),dt.convert(Yt),Lt)}finally{yt.bindFramebuffer(B.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(S,H,st,j,tt,Lt,Wt,Dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Vt=Vt[Wt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(H>=0&&H<=S.width-j&&st>=0&&st<=S.height-tt){let $t=yt.getBoundFramebuffer(B.READ_FRAMEBUFFER);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt);let te=S.textures[Dt],oe=te.format,Yt=te.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt);let re=Gl(te);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.bufferData(B.PIXEL_PACK_BUFFER,Lt.byteLength,B.STREAM_READ),B.readPixels(H,st,j,tt,dt.convert(oe),dt.convert(Yt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(B.READ_FRAMEBUFFER,$t);let xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await eh(B,xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Lt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Te),B.deleteSync(xe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,H=null,st=0){let j=Math.pow(2,-st),tt=Math.floor(S.image.width*j),Lt=Math.floor(S.image.height*j),Wt=H!==null?H.x:0,Dt=H!==null?H.y:0;qt.setTexture2D(S,0),yt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Wt,Dt,tt,Lt),yt.unbindTexture()},this.copyTextureToTexture=function(S,H,st=null,j=null,tt=0,Lt=0){let Wt,Dt,Vt,$t,te,oe,Yt,re,Te,xe=S.isCompressedTexture?S.mipmaps[Lt]:S.image;if(st!==null)Wt=st.max.x-st.min.x,Dt=st.max.y-st.min.y,Vt=st.isBox3?st.max.z-st.min.z:1,$t=st.min.x,te=st.min.y,oe=st.isBox3?st.min.z:0;else{let he=Math.pow(2,-tt);Wt=Math.floor(S.width*he),Dt=Math.floor(S.height*he),S.isDataArrayTexture?Vt=xe.depth:S.isData3DTexture?Vt=Math.floor(xe.depth*he):Vt=1,$t=0,te=0,oe=0}j!==null?(Yt=j.x,re=j.y,Te=j.z):(Yt=0,re=0,Te=0);let _e=dt.convert(H.format),Le=dt.convert(H.type),Xt;H.isData3DTexture?(qt.setTexture3D(H,0),Xt=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(qt.setTexture2DArray(H,0),Xt=B.TEXTURE_2D_ARRAY):(qt.setTexture2D(H,0),Xt=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let Oe=yt.getParameter(B.UNPACK_ROW_LENGTH),de=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),hi=yt.getParameter(B.UNPACK_SKIP_PIXELS),De=yt.getParameter(B.UNPACK_SKIP_ROWS),Zs=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,xe.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),yt.pixelStorei(B.UNPACK_SKIP_ROWS,te),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);let Yn=S.isDataArrayTexture||S.isData3DTexture,ui=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){let he=zt.get(S),Ie=zt.get(H),ln=zt.get(he.__renderTarget),Me=zt.get(Ie.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,ln.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ee=0;Ee<Vt;Ee++)Yn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(S).__webglTexture,tt,oe+Ee),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(H).__webglTexture,Lt,Te+Ee)),B.blitFramebuffer($t,te,$t+Wt,te+Dt,Yt,re,Yt+Wt,re+Dt,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(tt!==0||S.isRenderTargetTexture||zt.has(S)){let he=zt.get(S),Ie=zt.get(H);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Y),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,nt);for(let ln=0;ln<Vt;ln++)Yn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.__webglTexture,tt,oe+ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,he.__webglTexture,tt),ui?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.__webglTexture,Lt,Te+ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,Lt),tt!==0?B.blitFramebuffer($t,te,$t+Wt,te+Dt,Yt,re,Yt+Wt,re+Dt,B.COLOR_BUFFER_BIT,B.NEAREST):ui?B.copyTexSubImage3D(Xt,Lt,Yt,re,Te+ln,$t,te,Wt,Dt):B.copyTexSubImage2D(Xt,Lt,Yt,re,$t,te,Wt,Dt);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ui?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Xt,Lt,Yt,re,Te,Wt,Dt,Vt,_e,Le,xe.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Xt,Lt,Yt,re,Te,xe.width,xe.height,Vt,_e,xe.data):B.texSubImage3D(Xt,Lt,Yt,re,Te,Wt,Dt,Vt,_e,Le,xe):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Lt,Yt,re,Wt,Dt,_e,Le,xe.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Lt,Yt,re,xe.width,xe.height,_e,xe.data):B.texSubImage2D(B.TEXTURE_2D,Lt,Yt,re,Wt,Dt,_e,Le,xe);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Oe),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,hi),yt.pixelStorei(B.UNPACK_SKIP_ROWS,De),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,Zs),Lt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Xt),yt.unbindTexture()},this.initRenderTarget=function(S){zt.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),yt.unbindTexture()},this.resetState=function(){ot=0,K=0,at=null,yt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var x={slab:"#A9A7B8",white:"#F6F4EE",wall:"#EFEBE1",wallIn:"#F8F6F0",plinth:"#8E8AA6",timber:"#C99A66",timberD:"#A8794A",teal:"#2FA39A",violet:"#5B3BD6",yellow:"#EADF4A",coral:"#E8745A",sky:"#BFDDEC",grey:"#B9B7C9",greyD:"#6F6C85",dark:"#2A2740",steel:"#CDD3DA",leaf:"#6EA732",leafD:"#3F6B1F",clay:"#B8674A",glass:"#BFE3EE",concrete:"#A39FB0",screen:"#8FE3FF",green:"#7CFFB2",vinyl:"#DCE7E4",oak:"#D9B88C",tile:"#CBD3DE",paving:"#CFCBDD",solar:"#23366E",pane:"#7FA9C9",linen:"#FFFFFF",blue:"#6FA8DC"},zh=[{id:"ground",name:"Groundwork",tint:"#7D8BB5"},{id:"floor",name:"Floors",tint:"#F2C230"},{id:"walls",name:"Walls",tint:"#35C481"},{id:"open",name:"Doors and windows",tint:"#FF6F9C"},{id:"furniture",name:"Furniture",tint:"#A06BFF"},{id:"clinical",name:"Clinical equipment",tint:"#FF8A2B"},{id:"tech",name:"Power and network",tint:"#EADF4A"},{id:"outside",name:"Ramp and garden",tint:"#6EC72E"},{id:"roof",name:"Roof and solar",tint:"#3F8CFF"}];function Ws({id:i,W:t,D:e,storeys:n=1,fine:s=!0}){let r=[],a=[],o=[],l=[],h=[],c=[],p=[],f=[],m="ground",u=(I,O,F,b,N,k,z,Z,lt={})=>{let X={k:I,x:O,y:F,z:b,sx:N,sy:k,sz:z,c:Z,st:m,...lt};return r.push(X),X},y=(I,O,F,b,N,k,z,Z)=>u("box",(I+O)/2,.3+(F+b)/2,(N+k)/2,Math.abs(O-I),b-F,Math.abs(k-N),z,Z),g=(I,O,F,b,N,k,z)=>u("cyl",I,.3+(b+N)/2,O,F*2,N-b,F*2,k,z),d=(I,O,F,b,N,k)=>u("ball",I,.3+O,F,b*2,b*2,b*2,N,k),v=(I,O)=>{let F=m;m=I,O(),m=F},L=(I,O,F,b,N,k,z="vinyl",Z={})=>{let lt={id:I,name:O,short:Z.short||O,x0:F,x1:b,z0:N,z1:k,floor:z,w:b-F,d:k-N,zone:Z.zone||I,win:!0,...Z};return a.push(lt),lt},w=(I,O,F=1.1,b={})=>{o.push({x:I,z:O,w:F,...b})},E=s?Array.from({length:11},(I,O)=>O*.3):[0,.3,.9,1.5,2.1,2.4,3],T=s?.6:1.2;function _(){let I=[];for(let F of["x","z"]){let[b,N,k,z]=F==="x"?["z0","z1","x0","x1"]:["x0","x1","z0","z1"],Z=[...new Set(a.flatMap(lt=>[lt[b],lt[N]]).map(lt=>+lt.toFixed(3)))];for(let lt of Z){let X=a.filter(vt=>Math.abs(vt[b]-lt)<1e-6||Math.abs(vt[N]-lt)<1e-6),$=[...new Set(X.flatMap(vt=>[vt[k],vt[z]]).map(vt=>+vt.toFixed(3)))].sort((vt,W)=>vt-W),xt=null;for(let vt=0;vt<$.length-1;vt++){let W=$[vt],ct=$[vt+1],Ot=(W+ct)/2,Mt=X.filter(Gt=>Gt[k]<Ot&&Gt[z]>Ot),It=new Set(Mt.map(Gt=>Gt.zone)),Bt=Mt.length===1||It.size>1,Tt=Mt.length===1,B=Tt?Math.abs(Mt[0][b]-lt)<1e-6?1:-1:0;Bt&&xt&&xt.outer===Tt&&xt.inward===B&&Math.abs(xt.b-W)<1e-6?xt.b=ct:(xt=Bt?{ax:F,at:lt,a:W,b:ct,outer:Tt,inward:B,holes:[],who:Mt}:null,xt&&I.push(xt))}}}return I}function A(){m="ground";let I=.35,O=Math.max(1.9,t/14),F=Math.ceil((t+I*2)/O),b=Math.ceil((e+I*2)/O);for(let z=0;z<F;z++)for(let Z=0;Z<b;Z++){let lt=(t+I*2)/F,X=(e+I*2)/b;u("box",-I+lt*(z+.5),(.3-.03)/2,-I+X*(Z+.5),lt-.012,.3-.03,X-.012,x.slab,{o:z+Z*.6})}m="floor";let N=s?1:1.9;for(let z of a){let[Z,lt]=z.floor==="oak"?[1.5*N,.35*N*(s?1:1.4)]:[.75*N,.75*N],X=Math.max(1,Math.round(z.w/Z)),$=Math.max(1,Math.round(z.d/lt)),xt=z.w/X,vt=z.d/$;for(let W=0;W<X;W++)for(let ct=0;ct<$;ct++)u("box",z.x0+xt*(W+.5),.3-.015,z.z0+vt*(ct+.5),xt-.008,.03,vt-.008,x[z.floor],{v:1,o:((z.x0+W*xt)*.8+ct*.3)*19/t})}let k=_();for(let z of o){let Z=k.map(X=>{let[$,xt]=X.ax==="x"?[z.x,z.z]:[z.z,z.x];return{w:X,u:$,off:Math.abs(xt-X.at)+Math.max(0,X.a-$,$-X.b)*5}}).sort((X,$)=>X.off-$.off)[0];if(Z.off>.3)throw new Error(`${i}: no wall for the door at ${z.x}, ${z.z}`);let lt={a:Z.u-z.w/2,b:Z.u+z.w/2,sill:0,head:z.glass?2.4:2.1,door:!0,...z};lt.a=Z.u-z.w/2,lt.b=Z.u+z.w/2,Z.w.holes.push(lt)}for(let z of k){z.th=z.outer?.2:.12;let Z=z.outer?z.at+z.inward*.2/2:z.at;if(z.line=Z,z.outer)for(let W of z.who.length?a.filter(ct=>z.ax==="x"?Math.abs(ct.z0-z.at)<1e-6||Math.abs(ct.z1-z.at)<1e-6:Math.abs(ct.x0-z.at)<1e-6||Math.abs(ct.x1-z.at)<1e-6):[]){if(!W.win)continue;let[ct,Ot]=z.ax==="x"?[W.x0,W.x1]:[W.z0,W.z1];if(Ot<=z.a||ct>=z.b)continue;let Mt=W.win==="tall",It=Ot-ct,Bt=Mt?1.5:1.2,Tt=Math.floor((It-.5)/(Mt?1.8:2.2));if(Tt<1){It>1.5&&z.holes.push({a:(ct+Ot)/2-.3,b:(ct+Ot)/2+.3,sill:1.5,head:2.1,win:!0});continue}for(let B=0;B<Tt;B++){let Gt=ct+It*(B+.5)/Tt,Pt={a:Gt-Bt/2,b:Gt+Bt/2,sill:Mt?.3:.9,head:Mt?2.4:2.1,win:!0};z.holes.some(Ft=>Ft.a<Pt.b+.25&&Ft.b>Pt.a-.25)||z.holes.push(Pt)}}h.push(z),m="walls";let{ax:lt,a:X,b:$,th:xt,outer:vt}=z;for(let W=0;W<E.length-1;W++){let ct=E[W],Ot=E[W+1],Mt=[[X,$]];for(let It of z.holes)It.head>ct+.01&&It.sill<Ot-.01&&(Mt=Mt.flatMap(([Bt,Tt])=>It.b<=Bt||It.a>=Tt?[[Bt,Tt]]:[[Bt,It.a],[It.b,Tt]].filter(([B,Gt])=>Gt-B>.01)));for(let[It,Bt]of Mt){let Tt=[It];for(let B=Math.ceil((It+.12)/T)*T+(W%2?T/2:0)-T;B<Bt-.12;B+=T)B>It+.12&&Tt.push(B);Tt.push(Bt);for(let B=0;B<Tt.length-1;B++){let Gt=(Tt[B]+Tt[B+1])/2,Pt=Tt[B+1]-Tt[B],Ft=vt?W===0?x.plinth:x.wall:x.wallIn,yt={v:1,o:ct*20+(Gt*.35+Z*.12)*19/t};lt==="x"?u("box",Gt,.3+(ct+Ot)/2,Z,Pt,Ot-ct,xt,Ft,yt):u("box",Z,.3+(ct+Ot)/2,Gt,xt,Ot-ct,Pt,Ft,yt)}}}m="open";for(let W of z.holes){let ct=(Gt,Pt,Ft,yt,Kt,zt,qt,P)=>lt==="x"?y(Gt,Pt,Ft,yt,Z+Kt-zt/2,Z+Kt+zt/2,qt,P):y(Z+Kt-zt/2,Z+Kt+zt/2,Ft,yt,Gt,Pt,qt,P),Mt=W.door&&!W.glass?x.white:x.dark,It=xt+.02;if(ct(W.a,W.a+.05,W.sill,W.head,0,It,Mt),ct(W.b-.05,W.b,W.sill,W.head,0,It,Mt),ct(W.a+.05,W.b-.05,W.head-.05,W.head,0,It,Mt),W.win){l.push(W),ct(W.a+.05,W.b-.05,W.sill,W.sill+.05,0,It,Mt),ct(W.a+.05,W.b-.05,W.sill+.05,W.head-.05,0,.02,x.glass,{m:"glass"}),s&&ct((W.a+W.b)/2-.015,(W.a+W.b)/2+.015,W.sill+.05,W.head-.05,0,.05,Mt);continue}let Bt=W.side||(vt?z.inward:1),Tt=W.b-W.a;if(W.arch)continue;if(W.shut){ct(W.a+.05,W.b-.05,0,W.head-.05,0,.045,W.c||x.greyD),ct(W.b-.2,W.b-.12,1,1.04,0,.14,x.steel);continue}if(W.glass){for(let[Gt,Pt]of[[W.a-Tt*.22,W.a+Tt*.2],[W.b-Tt*.2,W.b+Tt*.22]])ct(Gt,Pt,0,W.head-.05,Bt*.16,.03,x.glass,{m:"glass"});ct(W.a-Tt*.24,W.b+Tt*.24,W.head-.05,W.head+.07,Bt*.16,.07,x.dark);continue}let B=W.park==="b"?[W.b-.06,W.b+Tt-.1]:[W.a-Tt+.1,W.a+.06];W.leaf=B,W.s=Bt,ct(B[0],B[1],.01,W.head-.02,Bt*(xt/2+.035),.04,W.c||x.teal),ct(B[0]-.02,(W.park==="b"?B[1]:W.b)+.02,W.head-.02,W.head+.05,Bt*(xt/2+.035),.06,x.steel)}}}let U=(I,O,F)=>{let b={s:(z,Z)=>[I+z,O+Z],n:(z,Z)=>[I-z,O-Z],e:(z,Z)=>[I+Z,O-z],w:(z,Z)=>[I-Z,O+z]}[F],N=F==="e"||F==="w",k=(z,Z,lt,X,$,xt,vt,W)=>{let[ct,Ot]=b(z,$),[Mt,It]=b(Z,xt);return y(Math.min(ct,Mt),Math.max(ct,Mt),lt,X,Math.min(Ot,It),Math.max(Ot,It),vt,W)};return k.tilt=(z,Z,lt,X,$,xt,vt,W,ct)=>k(z,Z,lt,X,$,xt,vt,{...ct,[N?"rz":"rx"]:(F==="s"||F==="w"?-1:1)*W}),k.cyl=(z,Z,lt,X,$,xt,vt)=>{let[W,ct]=b(z,Z);return g(W,ct,lt,X,$,xt,vt)},k.disc=(z,Z,lt,X,$,xt,vt)=>{let[W,ct]=b(z,lt);return u("cyl",W,.3+Z,ct,X*2,$,X*2,xt,{...vt,[N?"rz":"rx"]:Math.PI/2})},k.at=b,k},D={chair(I,O,F,b=x.teal){let N=U(I,O,F);N(-.23,.23,.4,.47,-.23,.23,b),N.cyl(0,0,.035,.02,.4,x.steel),N.cyl(0,0,.2,0,.03,x.steel),N(-.23,.23,.47,.88,-.26,-.2,b)},seats(I,O,F,b,N=.6,k=3){let z=b==="n"||b==="s";for(let Z=0;Z<F;Z++)D.chair(z?I+Z*N:I,z?O:O+Z*N,b,Z%k===1?x.yellow:x.teal);D.count+=F},count:0,stool(I,O,F=x.dark){g(I,O,.17,.44,.52,F),g(I,O,.03,.04,.44,x.steel),g(I,O,.18,.01,.04,x.steel)},table(I,O,F,b,N=.75,k=x.timber){y(I,O,N-.04,N,F,b,k);for(let z of[I+.05,O-.05])for(let Z of[F+.05,b-.05])y(z-.02,z+.02,0,N-.04,Z-.02,Z+.02,x.greyD)},bench(I,O,F,b,N=x.white){y(I,O,0,.86,F,b,N),y(I-.03,O+.03,.86,.9,F-.03,b+.03,x.steel)},shelf(I,O,F,b,N=5,k="z"){for(let z=0;z<4;z++){y(I,O,.1+z*.5,.13+z*.5,F,b,x.steel);let Z=k==="z"?b-F:O-I;for(let lt=0;lt<N;lt++){let X=(k==="z"?F:I)+Z*lt/N+.04,$=X+Z/N-.1,xt=.36+z*.5+lt%2*.06,vt=[x.timber,x.white,x.sky,x.coral,x.teal,x.violet][(z*2+lt)%6];k==="z"?y(I+.04,O-.04,.13+z*.5,xt,X,$,vt):y(X,$,.13+z*.5,xt,F+.04,b-.04,vt)}}},basin(I,O,F){let b=U(I,O,F);b(-.22,.22,.72,.86,-.22,.22,x.white),b.cyl(0,0,.14,.855,.868,x.sky),b.cyl(0,-.17,.015,.86,1.06,x.steel),b(-.1,.1,1.15,1.4,-.22,-.17,x.teal)},bin(I,O,F=x.yellow){g(I,O,.12,0,.36,F),g(I,O,.125,.36,.39,x.dark)},plant(I,O,F=1){g(I,O,.17*F,0,.34*F,x.clay);for(let[b,N,k]of[[0,.62,.2],[2.1,.74,.17],[4.2,.68,.18],[1,.92,.15]])d(I+Math.cos(b)*.1*F,N*F,O+Math.sin(b)*.1*F,k*F,b%2?x.leaf:x.leafD)},screen(I,O,F,b=.75,N=.5){v("tech",()=>{let k=U(I,O,F),z=N/2;k.cyl(0,0,.1,b,b+.015,x.dark),k(-.02,.02,b,b+.16,-.02,.02,x.dark),k(-z,z,b+.12,b+.45,-.018,.018,x.dark),k(-z+.02,z-.02,b+.14,b+.43,.019,.025,x.screen,{m:"glow"})})},desk(I,O,F,b=1.4){let N=U(I,O,F);N(-b/2,b/2,.71,.75,-.33,.33,x.timber),N(-b/2,-b/2+.05,0,.71,-.3,.3,x.greyD),N(b/2-.05,b/2,0,.71,-.3,.3,x.greyD);let k={n:"s",s:"n",e:"w",w:"e"}[F],[z,Z]=N.at(b*.22,0);D.screen(z,Z,k,.75,.46)},wallScreen(I,O,F,b=1.8,N=1.05,k=.95,z){v("tech",()=>{let Z=U(I,O,F);return Z(-b/2,b/2,N,N+k,-.03,.03,x.dark,{keep:1}),Z(-b/2+.04,b/2-.04,N+.04,N+k-.04,.031,.037,x.screen,{m:"glow",keep:1,board:z,face:F})})},couch(I,O,F,b=x.teal){v("clinical",()=>{let N=U(I,O,F);N(-.35,.35,.5,.62,-.9,.9,b),N(-.3,.3,.62,.72,-.86,-.45,x.white),N(-.22,.22,.1,.5,-.75,.75,x.grey),N(-.28,.28,0,.1,-.85,.85,x.greyD)})},curtain(I,O,F,b){v("clinical",()=>{let N=O-I>b-F,k=Math.round((N?O-I:b-F)/.12);y(I-.01,O+.01,2.25,2.28,F-.01,b+.01,x.steel);for(let z=0;z<k;z++)N?y(I+z*.12,I+z*.12+.1,.35,2.24,F+z%2*.05,F+.03+z%2*.05,x.sky):y(I+z%2*.05,I+.03+z%2*.05,.35,2.24,F+z*.12,F+z*.12+.1,x.sky)})},drip(I,O,F=x.sky){g(I,O,.16,0,.03,x.greyD),g(I,O,.014,.03,1.78,x.steel,{keep:1}),y(I-.05,I+.05,1.42,1.66,O-.02,O+.02,F,{keep:1})},pump(I,O,F){D.drip(I,O);let b=U(I,O,F);b(-.09,.09,1,1.24,-.05,.07,x.white),b(-.07,.07,1.12,1.21,.07,.075,x.green,{m:"glow"})},recliner(I,O,F,b=x.teal,N){v("clinical",()=>{let k=U(I,O,F);k(-.32,.32,.36,.5,-.3,.32,b),k.tilt(-.32,.32,.42,1.12,-.52,-.38,b,.5),k.tilt(-.28,.28,.22,.32,.3,.88,b,.28);for(let lt of[-1,1])k(lt*.38-.06,lt*.38+.06,.2,.62,-.3,.3,x.white);k(-.26,.26,0,.36,-.25,.25,x.greyD);let[z,Z]=k.at(.62,-.35);if(D.pump(z,Z,F),N){let[lt,X]=k.at(0,-.04);D.person(lt,X,N,"sit",F)}})},bed(I,O,F,b,N={}){v("clinical",()=>{let k=U(I,O,F);k(-.46,.46,.38,.5,-1,1,x.steel),k(-.44,.44,.5,.64,-.98,.98,x.linen),k(-.3,.3,.64,.74,-.92,-.55,x.sky),k(-.45,.45,.6,.68,-.25,.98,N.c||x.blue),k(-.48,.48,.3,1,-1.06,-1,x.timber),k(-.46,.46,.3,.8,1,1.05,x.timber);for(let[z,Z]of[[-.4,-.85],[.4,-.85],[-.4,.85],[.4,.85]])k.cyl(z,Z,.05,0,.38,x.greyD);if(N.drip!==0){let[z,Z]=k.at(.72,-.8);D.pump(z,Z,F)}if(N.monitor){let[z,Z]=k.at(-.75,-.8);g(z,Z,.03,0,1.25,x.steel);let lt=U(z,Z,F);lt(-.2,.2,1.2,1.5,-.03,.03,x.dark,{keep:1}),lt(-.17,.17,1.23,1.47,.031,.036,x.green,{m:"glow",keep:1})}if(b){let[z,Z]=k.at(0,-.1);D.person(z,Z,b,"lie",F)}})},ultrasound(I,O,F){v("clinical",()=>{let b=U(I,O,F);b(-.25,.25,.1,.8,-.25,.2,x.white),b(-.28,.28,.8,.86,-.25,.35,x.greyD),b(-.03,.03,.86,1.15,-.2,-.14,x.greyD),b(-.25,.25,1.1,1.48,-.2,-.16,x.dark),b(-.23,.23,1.12,1.46,-.16,-.155,x.screen,{m:"glow"})})},mammo(I,O,F){v("clinical",()=>{let b=U(I,O,F);b(-.3,.3,0,.12,-.3,.2,x.greyD),b(-.16,.16,.12,1.95,-.25,-.02,x.white,{keep:1}),b(-.16,.16,1.55,1.85,-.02,.42,x.white,{keep:1}),b(-.14,.14,1,1.07,-.02,.42,x.dark),b(-.13,.13,1.18,1.2,-.02,.4,x.glass,{m:"glass"})})},scanner(I,O,F,{deep:b=.9,c:N=x.violet}={}){v("clinical",()=>{let k=U(I,O,F);k(-1.05,1.05,.05,1.95,-b/2,b/2,x.white,{keep:1}),k(-1.05,1.05,0,.05,-b/2-.03,b/2+.03,x.greyD);for(let z of[-1,1])k.disc(0,1,z*(b/2+.006),.62,.02,N,{keep:1}),k.disc(0,1,z*(b/2+.014),.42,.02,x.dark,{keep:1});k(-.24,.24,.84,.92,-b/2-.1,b/2+2.05,x.white),k(-.2,.2,.92,.97,b/2+.05,b/2+2,x.teal),k(-.22,.22,0,.84,b/2+.55,b/2+1.7,x.grey),k(-.95,-.7,1.5,1.7,b/2,b/2+.01,x.screen,{m:"glow",keep:1})})},linac(I,O,F){v("clinical",()=>{let b=U(I,O,F),N={keep:1};b(-.85,.85,0,2.15,-1.75,-1.05,x.white,N),b.disc(0,1.25,-1,.72,.14,x.grey,N),b(-.36,.36,1.75,2.35,-1,.35,x.white,N),b(-.34,.34,1.62,2.4,.1,.62,x.violet,N),b.cyl(0,.36,.24,1.42,1.62,x.dark,N),b(-.55,.55,.5,.6,-.9,-.1,x.grey,N),b(-.26,.26,.86,.94,-.1,2,x.dark),b(-.24,.24,.94,.99,0,1.95,x.teal),b(-.28,.28,0,.86,1,1.7,x.greyD),b(-.9,.9,0,.015,.2,2.1,x.greyD)})},theatre(I,O,F,b){v("clinical",()=>{let N=U(I,O,F),k={keep:1};N(-.27,.27,.86,.98,-1,1,x.dark),N(-.29,.29,.98,1.04,-.55,1,x.teal),N(-.18,.18,.1,.86,-.25,.25,x.steel),N(-.32,.32,0,.1,-.55,.55,x.greyD);for(let[z,Z]of[[-.45,.33],[.5,.26]])N.cyl(z,.1,Z,2.05,2.15,x.white,k),N.cyl(z,.1,Z*.8,2.035,2.05,x.yellow,{m:"glow",keep:1});N(-.45,1.75,2.15,2.21,.07,.13,x.steel,k),N(1.69,1.77,0,2.2,.06,.14,x.steel,k),N(-.35,.35,.05,1.3,-1.95,-1.4,x.white),N(-.3,.3,1.3,1.62,-1.8,-1.74,x.dark,k),N(-.27,.27,1.33,1.59,-1.74,-1.735,x.green,{m:"glow",keep:1}),N(-1.35,-.75,.82,.88,.45,1.35,x.steel),N(-1.33,-.77,.88,.9,.48,1.32,x.sky);for(let z of[.5,1.3])for(let Z of[-1.3,-.8])N.cyl(Z,z,.02,0,.82,x.steel);if(b){let[z,Z]=N.at(0,-.15);D.person(z,Z,b,"lie",F,1.02)}})},robot(I,O,F){v("clinical",()=>{let b=U(I,O,F),N={keep:1};b(-.35,.35,0,.35,-.45,.35,x.white),b(-.17,.17,.35,1.85,-.35,-.05,x.white,N),b(-.5,.5,1.7,1.9,-.2,.15,x.grey,N);for(let k of[-.42,-.14,.14,.42])b(k-.05,k+.05,1.62,1.72,.1,.75,x.white,N),b(k-.035,k+.035,1.12,1.66,.68,.76,x.violet,N)})},console(I,O,F){v("clinical",()=>{let b=U(I,O,F);b(-.4,.4,0,.7,-.05,.3,x.white),b(-.35,.35,.7,1.35,0,.35,x.white),b(-.22,.22,1.1,1.25,-.03,0,x.dark)}),D.stool(I-{n:0,s:0,e:.6,w:-.6}[F],O-{n:-.6,s:.6,e:0,w:0}[F])},cabinet(I,O,F){v("clinical",()=>{let b=U(I,O,F),N={keep:1};b(-.7,.7,0,.78,-.4,.35,x.white),b(-.7,.7,.78,.84,-.4,.4,x.steel),b(-.7,.7,.84,1.75,-.4,-.32,x.white,N);for(let k of[-1,1])b(k*.68-.03,k*.68+.03,.84,1.75,-.32,.3,x.white,N);b(-.71,.71,1.75,2.1,-.4,.32,x.sky,N),b(-.65,.65,1.05,1.75,.27,.29,x.glass,{m:"glass",keep:1});for(let k=0;k<5;k++)b(-.45+k*.2,-.36+k*.2,.84,1,-.15,-.07,[x.coral,x.yellow,x.violet][k%3])})},fridge(I,O,F,b=x.sky){v("clinical",()=>{let N=U(I,O,F);N(-.35,.35,0,1.45,-.35,.3,x.white),N(-.31,.31,.08,1.39,.3,.32,b),N(.18,.3,1.15,1.25,.32,.325,x.green,{m:"glow"})})},analyser(I,O,F,b=.7){v("clinical",()=>{let N=U(I,O,F);N(-b/2,b/2,.9,1.38,-.25,.25,x.white),N(-b/2+.06,.02,1.05,1.3,.25,.256,x.screen,{m:"glow"}),N(.08,b/2-.05,.98,1.1,.25,.27,x.violet)})},microscope(I,O,F){v("clinical",()=>{let b=U(I,O,F);b(-.1,.1,.9,.93,-.15,.15,x.dark),b(-.02,.02,.93,1.25,-.13,-.07,x.dark),b.tilt(-.035,.035,1.08,1.32,0,.07,x.white,.5)})},tubes(I,O,F=8){v("clinical",()=>{y(I-.22,I+.22,.9,.96,O-.1,O+.1,x.white);for(let b=0;b<F;b++)g(I-.18+b*.36/(F-1),O,.015,.93,1.05,[x.coral,x.violet,x.yellow][b%3])})},rack(I,O,F){v("tech",()=>{let b=U(I,O,F);b(-.25,.25,0,1.6,-.3,.3,x.dark);for(let N=0;N<7;N++)b(-.2,.2,.25+N*.18,.31+N*.18,.3,.306,N%2?x.green:x.screen,{m:"glow"})})},battery(I,O,F=3){v("tech",()=>{for(let b=0;b<F;b++)y(I-.2,I+.2,0,.42,O+b*.34,O+.3+b*.34,x.leafD)})},toilet(I,O,F){v("clinical",()=>{let b=U(I,O,F);b(-.2,.2,0,.42,-.3,.3,x.white),b(-.22,.22,.42,.47,-.3,.33,x.sky),b(-.22,.22,.45,.95,-.55,-.35,x.white);for(let N of[-1,1])b(N*.42-.02,N*.42+.02,.74,.78,-.6,.35,x.coral),b(N*.42-.02,N*.42+.02,0,.74,.31,.35,x.coral)})},reception(I,O,F,b=2.6){let N=U(I,O,F),k=b/2,z=k*.1;N(-k,z,0,1,-.3,.3,x.violet),N(-k-.05,z+.05,1,1.05,-.36,.38,x.timber),N(z,k,0,.74,-.3,-.24,x.violet),N(z+.05,k+.05,.74,.78,-.36,.38,x.timber),N(k-.05,k,0,.74,-.24,.3,x.violet);let Z={n:"s",s:"n",e:"w",w:"e"}[F],[lt,X]=N.at(-k*.5,0);D.screen(lt,X,Z,1.05);let[$,xt]=N.at(k*.6,0);D.screen($,xt,Z,.78);for(let vt of[-k*.5,k*.6]){let[W,ct]=N.at(vt,-.75);D.chair(W,ct,F,x.dark),D.person(W,ct,vt<0?x.violet:x.teal,"sit",F)}},exam(I,O,F=x.violet,b={}){let N=b.w||3.4,k=b.d||3.6,z=X=>b.flip?O+k-X:O+X,Z=b.flip?"n":"s",lt=b.flip?"s":"n";D.couch(I+N-1.25,z(.65),"w"),D.table(I+N-1.6,I+N-.25,Math.min(z(2.55),z(3.2)),Math.max(z(2.55),z(3.2))),D.chair(I+N-.7,z(2.2),Z,x.dark),D.person(I+N-.7,z(2.2),F,"sit",Z),D.chair(I+N-1.95,z(2.9),"e",x.violet),D.screen(I+N-.6,z(2.8),lt,.75,.46),D.basinAt(I+.45,z(.45),Z),D.bin(I+.3,z(1))},basinAt(I,O,F){v("clinical",()=>D.basin(I,O,F))},person(I,O,F,b="stand",N="s",k=0){c.push({x:I,z:O,c:F,pose:b,dir:N,lift:k})},bunker(I,O=1,{gate:F=1.4,inner:b=.8,side:N="x0"}={}){return v("walls",()=>{let k=(W,ct,Ot,Mt)=>{let It=Math.max(1,Math.round((ct-W)/1.5)),Bt=Math.max(1,Math.round((Mt-Ot)/1.5));for(let Tt=0;Tt<5;Tt++)for(let B=0;B<It;B++)for(let Gt=0;Gt<Bt;Gt++)y(W+(ct-W)*B/It+.005,W+(ct-W)*(B+1)/It-.005,Tt*.6,Tt*.6+.595,Ot+(Mt-Ot)*Gt/Bt+.005,Ot+(Mt-Ot)*(Gt+1)/Bt-.005,x.concrete,{o:Tt*12+(B+Gt)*.5,solid:1})},z=I.x0+.1,Z=I.x1-.1,lt=I.z0+.1,X=I.z1-.06,$=N==="x0",xt=$?z+O:Z-O-F,vt=xt+F;k(z,Z,lt,lt+O),k(z,z+O,lt+O,X),k(Z-O,Z,lt+O,X),$?k(vt,Z-O,X-O,X):k(z+O,xt,X-O,X),$?k(vt,vt+b,lt+O+F+.2,X-O):k(xt-b,xt,lt+O+F+.2,X-O),I.gate=(xt+vt)/2,I.in={x0:$?vt+b:z+O,x1:$?Z-O:xt-b,z0:lt+O,z1:X-O}}),I}},G=(I,O,F,b,N,k,z,Z)=>u("box",(I+O)/2,(F+b)/2,(N+k)/2,O-I,b-F,k-N,z,Z),V=e+.36,R=.3*12,Y=1.5;function nt({door:I,wide:O=2.4,sign:F,canopy:b=x.violet}){m="outside";let N=I-O/2,k=I+O/2,z=Math.atan(.3/R),Z=Math.hypot(R,.3);G(N-.5,k+.5,0,.3-.005,V,V+Y,x.paving);for(let $=0;$<6;$++){let xt=($+.5)/6;u("box",I,.3*(1-xt)-.045,V+Y+R*xt,O,.08,Z/6-.01,x.paving,{rx:z})}for(let $ of[N+.05,k-.05]){u("box",$,.3/2+.85,V+Y+R/2,.045,.045,Z,x.yellow,{rx:z});for(let xt=0;xt<=4;xt++){let vt=xt/4;G($-.02,$+.02,Math.max(0,.3*(1-vt)-.05),.3*(1-vt)+.85,V+Y+R*vt-.02,V+Y+R*vt+.02,x.steel)}}G(N-.3,k+.3,.3+2.62,.3+2.72,e,e+1.75,b,{can:1});for(let $ of[N-.2,k+.2])G($-.04,$+.04,.3,.3+2.62,e+1.6,e+1.68,x.dark,{can:1});let lt=Math.max(1,t/26),X=F;G(X,X+.06*lt,0,2.4*lt,V+1.9,V+1.96,x.greyD),G(X+1.9*lt,X+1.96*lt,0,2.4*lt,V+1.9,V+1.96,x.greyD),G(X-.15*lt,X+2.11*lt,1.3*lt,2.5*lt,V+1.96,V+2.02,x.violet),G(X-.08*lt,X+2.04*lt,1.36*lt,2.44*lt,V+2.02,V+2.026,x.violet,{board:"name-"+i,face:"s"})}let ot=(I,O)=>{m="outside";for(let F=I;F+1.2<O;F+=1.7){G(F,F+1.2,0,.42,V+.1,V+.55,x.clay);for(let b=0;b<4;b++)u("ball",F+.18+b*.28,.55,V+.32,.36,.42,.36,b%2?x.leaf:x.leafD)}},K=(I,O,F=1)=>{m="outside",u("cyl",I,.8*F,O,.16*F,1.6*F,.16*F,x.timberD);for(let[b,N,k,z]of[[0,0,2.5,1.5],[.6,.55,2,1.15],[2.7,.6,2.1,1.2],[4.6,.55,1.9,1.1],[1.7,.3,3,1]])u("ball",I+Math.cos(b)*N*F,k*F,O+Math.sin(b)*N*F,z*F,z*.92*F,z*F,N>.5?x.leaf:x.leafD)},at=(I,O,F,b,N)=>{m="outside";let k=U(I,O,F),z=(Z,lt,X,$,xt,vt,W,ct)=>k(Z,lt,X-.3,$-.3,xt,vt,W,ct);z(-.95,.95,.4,2.15,-2.3,1.1,b),z(-.95,.95,.4,1.25,1.1,2.2,b),z(-.88,.88,1.25,1.95,1.1,1.55,x.dark),z(-.97,.97,1.05,1.25,-2.31,1.12,N),z(-.13,.13,1.45,2,-2.33,-2.3,x.coral),z(-.35,.35,1.6,1.85,-2.34,-2.3,x.coral),z(-.3,.3,2.15,2.27,.3,.6,x.blue);for(let[Z,lt]of[[-.85,-1.4],[.85,-1.4],[-.85,1.35],[.85,1.35]]){let[X,$]=k.at(Z,lt),xt=F==="n"||F==="s";u("cyl",X,.36,$,.72,.22,.72,x.dark,xt?{rz:Math.PI/2}:{rx:Math.PI/2})}};function it({upper:I,solar:O=!0}={}){m="roof";let F=(k,z,Z,lt,X,$,xt)=>{let vt=Math.max(1.15,(z-k)/16),W=Math.round((z-k)/vt),ct=Math.max(3,Math.round((lt-Z)/(vt*2.2)));for(let Ot=0;Ot<W;Ot++)for(let Mt=0;Mt<ct;Mt++){let It=(z-k)/W,Bt=(lt-Z)/ct;u("box",k+It*(Ot+.5),.3+X+.08,Z+Bt*(Mt+.5),It-.01,.16,Bt-.01,x.white,{lift:1,o:xt+Ot*.1+Mt*.05})}for(let[Ot,Mt,It,Bt]of[[k,z,Z,Z+.16],[k,z,lt-.16,lt],[k,k+.16,Z+.16,lt-.16],[z-.16,z,Z+.16,lt-.16]])u("box",(Ot+Mt)/2,.3+X+.34,(It+Bt)/2,Mt-Ot,.36,Bt-It,x.wall,{lift:1,o:xt+2});if($){let Ot=Math.max(1,t/24),Mt=1.06*Ot,It=1.7*Ot,Bt=Math.floor((z-k-1.6)/(Mt+.06)),Tt=Math.floor((lt-Z-1.4)/(It*1.35));for(let B=0;B<Tt;B++)for(let Gt=0;Gt<Bt;Gt++){let Pt=k+.8+Gt*(Mt+.06)+Mt/2,Ft=Z+.9+It/2+B*It*1.35;u("box",Pt,.3+X+.55,Ft,Mt,.04,It,x.solar,{lift:1,rx:.2,o:xt+3+Gt*.03+B*.1})}}};if(!I){F(-.1,t+.1,-.1,e+.1,3,O,0);return}let b=I,N=0;F(-.1,t+.1,-.1,e+.1,3,!1,0);for(let k=1;k<n;k++){N=k*5;let z=3*k+.16,Z=2.4,lt=(X,$,xt,vt,W)=>{let ct=Math.round((vt-xt)/Z),Ot=(vt-xt)/ct;for(let Mt=0;Mt<ct;Mt++){let It=xt+Ot*(Mt+.5),Bt=(Tt,B,Gt,Pt=.2,Ft=Ot)=>u("box",X==="x"?It:$,.3+z+Tt+B/2,X==="x"?$:It,X==="x"?Ft-.01:Pt,B,X==="x"?Pt:Ft-.01,Gt,{lift:1,o:N+(Mt+W)*.03});Bt(0,.9,Mt%5===2?b.c||x.violet:x.wall),Bt(.9,1.25,x.pane,.1,Ot-.35),Bt(2.15,.68,x.wall)}};lt("x",b.z0,b.x0,b.x1,0),lt("x",b.z1,b.x0,b.x1,3),lt("z",b.x0,b.z0,b.z1,6),lt("z",b.x1,b.z0,b.z1,9),k===n-1?F(b.x0-.1,b.x1+.1,b.z0-.1,b.z1+.1,3*n+.05,O,N+1):u("box",(b.x0+b.x1)/2,.3+3*(k+1)+.06,(b.z0+b.z1)/2,b.x1-b.x0,.1,b.z1-b.z0,x.white,{lift:1,o:N+1})}}function pt(I,O,F,b=[]){m="tech";let N=2.72,k=s?1.2:2.4;for(let z=I;z<O-.1;z+=k)y(z,Math.min(z+k-.01,O),N,N+.03,F-.015,F+.015,x.yellow,{m:"wire"});for(let[z,Z,lt]of b)y(z-.012,z+.012,N,N+.02,Math.min(F,Z),Math.max(F,Z),x.yellow,{m:"wire"}),y(z-.012,z+.012,lt,N,Z-.012,Z+.012,x.yellow,{m:"wire"});for(let z=I+3;z<O;z+=8)g(z,F+.8,.13,2.82,2.88,x.white),g(z,F+.8,.03,2.8,2.82,x.green,{m:"glow"})}let Ct=(I,O,F,b,N={})=>f.push({id:I,at:O,look:F,up:b,...N});function Nt(){Jt();let I=a.reduce((F,b)=>F+b.w*b.d,0);for(let F of f)if(!F.pin){let b=a.find(N=>F.at[0]>N.x0&&F.at[0]<N.x1&&F.at[1]>N.z0&&F.at[1]<N.z1);F.pin=b?[(b.x0+b.x1)/2,(b.z0+b.z1)/2]:F.at}let O=3*n+.3;return{id:i,W:t,D:e,parts:r,rooms:a,doors:o,windows:l,walls:h,marks:p,seats:D.count,staff:c,stops:f,area:I,storeys:n,stages:n>1?zh.map(F=>F.id==="roof"?{...F,name:"Upper floors and roof"}:F):zh,sheet:{x0:-3.4,x1:t+3.4,z0:-2.6,z1:e+7.2},top:O,wave:[t/2,e],ground:(F,b)=>{let N=V+Y;return b>N+R?0:b>N?.3*(N+R-b)/R:.3}}}function Jt(){let b=Math.ceil((t+2)/.2),N=Math.ceil((e+8)/.2),k=new Float32Array(b*N).fill(1),z=.34,Z=.75;for(let $ of r){if($.st==="floor"||$.st==="ground"||$.lift||$.st==="outside"&&$.y-$.sy/2<.02&&$.y+$.sy/2<=.3+.01)continue;let xt=$.y-$.sy/2-.3;if($.y+$.sy/2-.3<.1&&$.st!=="outside"||xt>1.75||$.rx&&$.st==="outside"&&$.sx>1)continue;let W=$.rx||$.rz?.15:0,ct=$.sx/2+W,Ot=$.sz/2+W,Mt=Math.max(0,Math.floor(($.x-ct-Z- -1)/.2)),It=Math.min(b-1,Math.ceil(($.x+ct+Z- -1)/.2)),Bt=Math.max(0,Math.floor(($.z-Ot-Z-0)/.2)),Tt=Math.min(N-1,Math.ceil(($.z+Ot+Z-0)/.2));for(let B=Mt;B<=It;B++)for(let Gt=Bt;Gt<=Tt;Gt++){let Pt=Math.hypot(Math.max(0,Math.abs(-1+B*.2-$.x)-ct),Math.max(0,Math.abs(0+Gt*.2-$.z)-Ot)),Ft=B+Gt*b;Pt<z?k[Ft]=1/0:Pt<Z&&(k[Ft]=Math.max(k[Ft],1+(Z-Pt)*5))}}for(let $=0;$<N;$++)for(let xt=0;xt<b;xt++){let vt=-1+xt*.2;0+$*.2<e&&(vt<0||vt>t)&&(k[xt+$*b]=1/0)}let lt=([$,xt])=>{let vt=Math.round(($- -1)/.2),W=Math.round((xt-0)/.2),ct=-1,Ot=1e9;for(let Mt=-7;Mt<=7;Mt++)for(let It=-7;It<=7;It++){let Bt=vt+Mt,Tt=W+It;if(Bt<0||Tt<0||Bt>=b||Tt>=N)continue;let B=Bt+Tt*b,Gt=Mt*Mt+It*It;k[B]<1/0&&Gt<Ot&&(Ot=Gt,ct=B)}return ct},X=($,xt)=>{let vt=lt($),W=lt(xt),ct=new Float64Array(b*N).fill(1/0),Ot=new Int32Array(b*N).fill(-1),Mt=[[0,vt]];ct[vt]=0;let It=Pt=>{Mt.push(Pt);let Ft=Mt.length-1;for(;Ft;){let yt=Ft-1>>1;if(Mt[yt][0]<=Mt[Ft][0])break;[Mt[yt],Mt[Ft]]=[Mt[Ft],Mt[yt]],Ft=yt}},Bt=()=>{let Pt=Mt[0],Ft=Mt.pop();if(Mt.length){Mt[0]=Ft;let yt=0;for(;;){let Kt=yt,zt=2*yt+1;if(zt<Mt.length&&Mt[zt][0]<Mt[Kt][0]&&(Kt=zt),zt+1<Mt.length&&Mt[zt+1][0]<Mt[Kt][0]&&(Kt=zt+1),Kt===yt)break;[Mt[Kt],Mt[yt]]=[Mt[yt],Mt[Kt]],yt=Kt}}return Pt},Tt=W%b,B=W/b|0;for(;Mt.length;){let[,Pt]=Bt();if(Pt===W)break;let Ft=Pt%b,yt=Pt/b|0;for(let Kt=-1;Kt<=1;Kt++)for(let zt=-1;zt<=1;zt++){if(!Kt&&!zt)continue;let qt=Ft+Kt,P=yt+zt;if(qt<0||P<0||qt>=b||P>=N)continue;let M=qt+P*b;if(k[M]===1/0||Kt&&zt&&(k[Ft+P*b]===1/0||k[qt+yt*b]===1/0))continue;let Q=ct[Pt]+Math.hypot(Kt,zt)*(k[M]+k[Pt])/2;Q<ct[M]-1e-6&&(ct[M]=Q,Ot[M]=Pt,It([Q+Math.hypot(qt-Tt,P-B),M]))}}if(Ot[W]<0&&vt!==W)return null;let Gt=[];for(let Pt=W;Pt>=0;Pt=Ot[Pt])Gt.push([-1+Pt%b*.2,0+(Pt/b|0)*.2]);return Gt.reverse()};f.forEach(($,xt)=>{let vt=xt?f[xt-1].at:[$.at[0],e+7.2],W=X(vt,$.at);if(!W){$.way=[vt,$.at],$.lost=!0;return}let ct=W;for(let It=0;It<6;It++)ct=ct.map((Bt,Tt)=>Tt&&Tt<ct.length-1?[(ct[Tt-1][0]+2*Bt[0]+ct[Tt+1][0])/4,(ct[Tt-1][1]+2*Bt[1]+ct[Tt+1][1])/4]:Bt);$.at=ct[ct.length-1];let Ot=[ct[0]],Mt=0;for(let It=1;It<ct.length-1;It++)Mt+=Math.hypot(ct[It][0]-ct[It-1][0],ct[It][1]-ct[It-1][1]),Mt>.8&&(Ot.push(ct[It]),Mt=0);Ot.push($.at),$.way=Ot})}return{add:u,box:y,cyl:g,ball:d,as:v,room:L,door:w,structure:A,K:D,loc:U,outside:nt,planters:ot,tree:K,van:at,roof:it,network:pt,stop:Ct,done:Nt,pz:V,set stage(I){m=I},get rooms(){return a}}}var me=x.yellow==="#EADF4A"?"#E9A23B":x.yellow;function O0(){let e=Ws({id:"l4",W:14,D:10}),{K:n,room:s,door:r,box:a,cyl:o}=e;s("oral","Mouth check",0,3.4,0,3.8),s("women","Women's screening",3.4,7.2,0,3.8,"vinyl",{short:"Women's screening"}),s("talk","Results and video call",7.2,10.4,0,3.8,"oak",{short:"Results, video"}),s("store","Store and power",10.4,12,0,3.8,"tile",{short:"Store"}),s("toilet","Accessible toilet",12,14,0,3.8,"tile",{short:"Toilet"}),s("corridor","Corridor",0,14,3.8,5.6,"oak",{zone:"hall"}),s("waiting","Registration and waiting",0,9.4,5.6,10,"oak",{zone:"hall",win:"tall"}),s("home","Home care team",9.4,14,5.6,10,"vinyl"),r(3.2,10,1.9,{glass:!0}),r(2.4,3.8,1.1,{c:x.teal}),r(6.2,3.8,1.1,{c:x.coral}),r(9.4,3.8,1.1,{c:x.violet}),r(11.3,3.8,1,{shut:!0}),r(13.1,3.8,1,{shut:!0,c:x.sky}),r(10.6,5.6,1.1,{c:x.leaf,park:"b"}),r(14,8.6,1.1,{shut:!0,c:x.leafD}),e.structure(),e.stage="furniture",n.reception(1.3,7.7,"e",2.6),a(.24,.46,0,1.9,5.9,6.7,x.timberD),n.seats(5,9.4,6,"n"),n.seats(5,6.3,5,"s"),a(8.3,9.3,0,.012,7.3,8.6,x.sky),n.plant(4.4,9.4),n.person(5.6,6.3,me,"sit","s"),n.person(6.8,9.4,x.coral,"sit","n"),n.person(7.4,9.4,me,"sit","n"),n.wallScreen(9.28,6.5,"w",1,1.3,.7,"token"),e.as("clinical",()=>{let l=e.loc(1.45,1.7,"s");l(-.3,.3,.42,.55,-.3,.35,x.teal),l.tilt(-.3,.3,.5,1.2,-.6,-.46,x.teal,.75),l.tilt(-.26,.26,.3,.4,.32,1,x.teal,.2),l(-.25,.25,0,.42,-.25,.25,x.greyD),o(.7,1.2,.18,0,.04,x.steel),o(.7,1.2,.02,.04,1.85,x.steel,{keep:1}),a(.7,1.35,1.82,1.86,1.18,1.22,x.steel,{keep:1}),o(1.4,1.2,.13,1.72,1.82,x.white,{keep:1}),o(1.4,1.2,.1,1.71,1.72,x.yellow,{m:"glow",keep:1})}),n.stool(2.25,1.5),n.person(2.25,1.5,x.teal,"sit","w"),n.bench(.3,.8,2.3,3.4),n.basinAt(2.9,.45,"s"),n.bin(3.1,1.1),n.table(1.9,3.1,.25,.7),n.screen(2.2,.45,"s"),n.couch(4.4,1.5,"s",x.coral),n.curtain(3.6,5.3,2.75,2.8),n.curtain(5.35,5.4,.4,2),e.as("clinical",()=>{o(4.4,2.6,.18,0,.04,x.steel),o(4.4,2.6,.02,.04,1.3,x.steel),o(4.4,2.6,.1,1.2,1.34,x.white)}),n.basinAt(6.8,.45,"s"),n.bin(6.95,1.1),n.desk(6.75,2.1,"w",1.2),n.stool(5.1,1),n.person(6,1.35,x.coral,"stand"),n.table(8.2,9.4,1.25,2.05,.75,x.timber),n.chair(7.85,1.65,"e",x.violet),n.person(7.85,1.65,x.violet,"sit","e"),n.chair(9.75,1.4,"w"),n.chair(9.75,2.05,"w",x.yellow),n.wallScreen(8.8,.26,"s",1.5,1,.85,"video"),n.shelf(9.55,9.95,6.6,9.6,6),n.table(11.2,12.8,7.2,8.1),n.chair(11.5,6.85,"s"),n.chair(12.4,8.5,"n",x.violet),n.person(11.5,6.85,x.leaf,"sit","s"),n.person(12.9,6.6,x.leafD,"stand");for(let l=0;l<4;l++)a(10.4+l*.5,10.75+l*.5,0,.32,9.35,9.6,[x.coral,x.teal,x.violet,x.coral][l]),a(10.48+l*.5,10.67+l*.5,.32,.38,9.45,9.5,x.dark);return e.as("clinical",()=>{a(11.4,11.9,.75,.95,7.4,7.7,x.coral),a(12.1,12.6,.75,.82,7.4,7.8,x.white)}),n.shelf(10.55,10.95,.4,2.2,4),n.rack(11.65,.55,"s"),n.battery(11.7,1.2),n.toilet(13.3,.95,"s"),n.basinAt(12.4,2.9,"e"),e.network(.4,14-.4,3.98,[[2.2,.45,.8],[6.75,2.3,.8],[8.8,.3,1.9],[11.65,.6,1.6],[1.3,7.05,1.05],[9.25,6.5,2]]),e.outside({door:3.2,wide:2.2,sign:6}),e.planters(9.6,13.6),e.tree(-1.7,9.4,1),e.tree(-1.6,1.4,.9),e.tree(15.9,1.6,.95),e.van(15.75,8.4,"s",x.white,x.leaf),e.roof(),e.stop("arrive",[3.2,15],[3.2,1.5,10],{r:9.5,az:24,el:22,t:[3.6,1.1,10+.6]}),e.stop("register",[2.75,8.2],[1.2,.85,7.7],{r:6.6,az:42,el:47,t:[1.9,.9,7.6]},{pin:[1.6,7.7]}),e.stop("mouth",[2.55,2.75],[1.4,.8,1.6],{r:6,az:24,el:52,t:[1.7,.7,1.8]}),e.stop("women",[5.9,2.8],[4.5,.8,1.5],{r:6.2,az:20,el:54,t:[5.2,.7,1.8]}),e.stop("results",[9.4,2.75],[8.5,1.2,.6],{r:6,az:-14,el:50,t:[8.8,.8,1.7]}),e.stop("home",[10.7,6.7],[12,.7,8.2],{r:7.2,az:30,el:48,t:[12.3,.7,7.9]},{staff:1}),e.done()}function B0(){let e=Ws({id:"l3",W:27.8,D:18}),{K:n,room:s,door:r,box:a,cyl:o}=e,l=s("radio","Radiotherapy room",0,9.2,0,8.2,"tile",{short:"Radiotherapy",win:!1});s("plan","Treatment planning",9.2,12.4,0,3.6,"vinyl",{short:"Planning"}),s("control","Control room",9.2,12.4,3.6,8.2,"vinyl",{short:"Control"}),s("day","Day care chemotherapy",12.4,22.4,0,8.2,"vinyl",{win:"tall"}),s("drug","Drug preparation",22.4,27.8,0,4,"vinyl",{short:"Drug room"}),s("pharm","Pharmacy store",22.4,27.8,4,8.2,"tile",{short:"Pharmacy"}),s("corridor","Corridor",0,27.8,8.2,10.4,"oak",{zone:"hall"}),s("ct","CT for planning",0,5.6,10.4,18,"vinyl",{short:"Planning CT"}),s("biopsy","Ultrasound and biopsy",5.6,9.8,10.4,14.4,"vinyl",{short:"Biopsy"}),s("wc1","Accessible toilet 1",5.6,9.8,14.4,16.2,"tile",{short:"Toilet"}),s("wc2","Accessible toilet 2",5.6,9.8,16.2,18,"tile",{short:"Toilet"}),s("waiting","Registration and waiting",9.8,19.4,10.4,18,"oak",{zone:"hall",win:"tall"}),s("side","Side corridor",19.4,21,10.4,18,"oak",{zone:"hall",short:""}),s("consult1","Consulting room 1",21,24.4,10.4,14,"vinyl",{short:"Consulting 1"}),s("consult2","Consulting room 2",24.4,27.8,10.4,14,"vinyl",{short:"Consulting 2"}),s("theatre","Minor theatre",21,27.8,14,18,"vinyl"),n.bunker(l,1,{side:"x1"}),r(14.6,18,2.6,{glass:!0}),r(l.gate,8.2,1.3,{shut:!1,c:x.dark}),r(11.4,8.2,1.1,{c:x.violet}),r(10.8,3.6,1.1,{c:x.violet}),r(17.4,8.2,1.7,{c:x.teal,park:"b"}),r(24.2,8.2,1.1,{c:x.leaf,park:"b"}),r(23.4,4,1.1,{c:x.leaf,park:"b"}),r(4.6,10.4,1.3,{c:x.sky}),r(8.7,10.4,1.2,{c:x.coral}),r(9.8,15.3,1,{shut:!0,c:x.sky}),r(9.8,17.1,1,{shut:!0,c:x.sky}),r(21.75,10.4,1.1,{c:x.violet,park:"b"}),r(25.15,10.4,1.1,{c:x.violet,park:"b"}),r(21,16.2,1.4,{c:x.teal}),e.structure(),e.stage="furniture",n.reception(11.3,13.6,"e",3.4),n.seats(16,11.9,6,"s"),n.seats(16,13.8,6,"s"),n.seats(16.9,17.35,4,"n"),a(16,17.2,0,.012,15,16.3,x.sky),n.plant(13,17.4,1.2),n.plant(10.4,17.4);for(let[h,c,p]of[[16.6,11.9,"s"],[18.4,13.8,"s"],[17.5,17.35,"n"],[17.2,13.8,"s"]])n.person(h,c,p==="n"?x.coral:me,"sit",p);n.wallScreen(10,11.4,"e",1.1,1.3,.7,"token"),n.exam(21,10.4,x.violet,{flip:!0}),n.exam(24.4,10.4,x.teal,{flip:!0}),n.theatre(24.6,15.9,"w",me),n.bench(21.4,23.4,17.35,17.75),n.basinAt(27.3,14.5,"s"),n.person(24.3,16.75,x.teal,"stand"),n.person(24.9,15.05,x.teal,"stand"),n.couch(7,13.1,"e"),n.ultrasound(7.4,12.2,"e"),n.mammo(6.15,11.4,"e"),n.stool(7.95,12.35),n.person(7.95,12.35,x.coral,"sit","s"),n.basinAt(9.4,13.9,"w"),n.bin(9.5,13.2),n.scanner(2.7,12.3,"s"),n.table(4.3,5.4,16.6,17.4),n.curtain(.3,1.7,16.2,16.25),n.stool(1,17.2),n.toilet(6.4,15.3,"e"),n.basinAt(8.2,14.75,"s"),n.toilet(6.4,17.1,"e"),n.basinAt(8.2,16.55,"s"),n.cabinet(25.4,.62,"s"),n.stool(25.4,1.35),n.person(25.4,1.35,x.leafD,"sit","n"),n.fridge(27.2,1.6,"w"),n.shelf(22.6,23,.5,2.6,5),n.shelf(27.2,27.6,4.4,7.8,7),n.table(24.6,26.4,4.6,5.2),n.bin(26.6,.7,x.violet),n.shelf(22.6,23,5,7.6,5);for(let h=0;h<4;h++)n.recliner(13.5+h*2.35,1.25,"s",h%2?x.violet:x.teal,[me,null,x.coral,me][h]);for(let[h,c]of[13.5,15.4,19.7,21.3].entries())n.recliner(c,6.9,"n",h%2?x.teal:x.violet,[null,me,x.sky,null][h]);return n.desk(18,3.9,"s",1.9),n.chair(18,3.35,"s",x.dark),n.person(18,3.35,x.teal,"sit","s"),n.person(14.55,2.3,x.teal,"stand"),n.plant(12.9,4.1),n.plant(22,4.1),n.linac(3.6,3.2,"s"),n.person(4.7,4.6,x.violet,"stand"),n.shelf(1.2,1.55,5,6.8,4),n.desk(10.2,5.6,"w",1.6),n.chair(10.8,5.6,"w",x.dark),n.person(10.8,5.6,x.violet,"sit","w"),n.wallScreen(9.34,5.6,"e",1.8,1.25,.8,"cctv"),n.table(9.45,11.9,.35,1.05),n.screen(10,.6,"s"),n.screen(10.9,.6,"s"),n.chair(10.4,1.5,"n",x.dark),n.person(10.4,1.5,x.leaf,"sit","n"),e.as("clinical",()=>{a(l.gate-.3,l.gate+.3,2.3,2.45,8.27,8.33,x.dark,{keep:1}),a(l.gate-.26,l.gate+.26,2.33,2.42,8.33,8.335,x.yellow,{m:"glow",keep:1})}),n.rack(27.35,6-1.9,"w"),e.network(.4,27.8-.4,8.42,[[10.2,5.6,.8],[10,.5,.8],[18.4,3.9,.8],[23.8,13.2,.8],[27.2,13.2,.8],[11.3,12.7,1.05]]),e.outside({door:14.6,wide:3.2,sign:18.4}),e.planters(.6,11.6),e.planters(22.4,27.4),e.tree(-1.7,16.6,1.25),e.tree(-1.6,3,1.1),e.tree(29.6,2.4,1.2),e.van(29.5,14.4,"s",x.white,x.coral),e.roof(),e.stop("arrive",[14.6,23],[14.6,1.5,18],{r:13,az:24,el:22,t:[15,1.1,18]}),e.stop("consult",[21.9,12.6],[23.5,.85,11.7],{r:6.6,az:200,el:56,t:[22.8,.8,12.3]}),e.stop("biopsy",[8.75,11.6],[7.1,.8,12.9],{r:6.8,az:150,el:54,t:[7.7,.8,12.4]}),e.stop("drug",[23.55,3.1],[25.4,1.1,.8],{r:7,az:-24,el:54,t:[25,.9,1.9]},{staff:1}),e.stop("chemo",[17,5.5],[15,.7,1.6],{r:11.5,az:10,el:48,t:[17.4,.6,3.9]}),e.stop("radio",[4.9,6.2],[3.6,1.2,3],{r:11,az:32,el:52,t:[5.6,.9,4.6]}),e.stop("theatre",[22.4,16.2],[24.6,1,15.8],{r:8,az:-30,el:50,t:[24.2,.9,16]}),e.done()}function z0(){let e=Ws({id:"l2",W:40,D:24.4,storeys:3,fine:!1}),{K:n,room:s,door:r,box:a}=e,o=s("radio","Radiotherapy room",0,9.2,0,8.6,"tile",{short:"Radiotherapy",win:!1});s("control","Control room",0,9.2,8.6,11,"vinyl",{short:"Control"}),s("pet","PET-CT",9.2,15.6,0,7,"vinyl",{win:!1}),s("petc","Scan control",9.2,12.4,7,11,"vinyl",{short:"Scan control"}),s("rest","Quiet room before the scan",12.4,15.6,7,11,"vinyl",{short:"Quiet room"}),s("ot1","Theatre 1",15.6,22.6,0,7,"vinyl",{win:!1}),s("ot2","Theatre 2",22.6,29.6,0,7,"vinyl",{win:!1}),s("recovery","Recovery",15.6,29.6,7,11,"vinyl"),s("ward","Ward",29.6,40,0,11,"oak"),s("corridor","Corridor",0,40,11,13.4,"oak",{zone:"hall"}),s("day","Day care chemotherapy",0,10,13.4,20.4,"vinyl",{short:"Day care"}),s("drug","Drug preparation",0,4.6,20.4,24.4,"vinyl",{short:"Drug room"}),s("pharm","Pharmacy",4.6,10,20.4,24.4,"tile"),s("lobby","Registration and waiting",10,24,13.4,24.4,"oak",{zone:"hall",win:"tall"}),s("side","Side corridor",24,26,13.4,24.4,"oak",{zone:"hall",short:""}),s("board","Tumour board room",26,33.6,13.4,18.4,"oak",{short:"Tumour board"}),s("path","Pathology lab",33.6,40,13.4,18.4,"vinyl",{short:"Pathology"}),s("side2","Clinic corridor",26,40,18.4,20.4,"oak",{zone:"hall",short:""});for(let l=0;l<4;l++)s("consult"+(l+1),"Consulting room "+(l+1),26+l*3.5,29.5+l*3.5,20.4,24.4,"vinyl",{short:"Consulting "+(l+1)});n.bunker(o,1.1,{side:"x1"}),r(17,24.4,3.2,{glass:!0}),r(o.gate,8.6,1.3,{c:x.dark}),r(o.gate,11,1.4,{c:x.violet}),r(10.8,11,1.1,{shut:!0}),r(14,11,1.3,{c:x.sky,park:"b"}),r(14.4,7,1.3,{c:x.sky}),r(17.2,11,1.7,{c:x.teal,park:"b"}),r(17.4,7,1.7,{c:x.teal,park:"b"}),r(27.9,7,1.7,{c:x.teal}),r(34.8,11,1.8,{c:x.leaf}),r(7,13.4,1.6,{c:x.teal}),r(2.6,20.4,1.1,{c:x.leaf}),r(10,22.4,1.2,{shut:!0,c:x.leaf}),r(26,16,1.4,{c:x.violet}),r(35.4,13.4,1.3,{c:x.coral,park:"b"});for(let l=0;l<4;l++)r(26.75+l*3.5,20.4,1.1,{c:[x.violet,x.teal,x.coral,x.leaf][l],park:"b"});e.structure(),e.stage="furniture",n.reception(12.4,17.6,"e",4);for(let l of[15.2,17.1,19,20.9])n.seats(18.9,l,7,"s"),n.person(18.9+.6*(l*7%5|0),l,me,"sit","s");n.person(21.9,19,x.coral,"sit","s"),n.plant(14.4,23.6,1.4),n.plant(11,23.6,1.4),n.plant(23.2,23.6,1.4),n.wallScreen(10.12,15,"e",1.5,1.2,.9,"token"),n.shelf(9.4,9.8,20.8,21.7,2);for(let l=0;l<4;l++)n.exam(26+l*3.5,20.4,[x.violet,x.teal,x.coral,x.leafD][l],{flip:!0,w:3.5,d:4});n.linac(3.6,3.4,"s"),n.person(4.8,4.9,x.violet,"stand"),n.shelf(1.35,1.7,5.2,7,4),n.table(.8,5.2,8.95,9.6);for(let l of[1.6,2.8,4.2])n.screen(l,9.2,"s");n.chair(2.2,10.1,"n",x.dark),n.chair(4.2,10.1,"n",x.dark),n.person(2.2,10.1,x.violet,"sit","n"),n.person(4.2,10.1,x.leaf,"sit","n"),n.scanner(10.8,3.2,"e",{deep:1.7,c:x.coral}),n.recliner(13.3,8,"s",x.violet),n.person(12.6,4.9,x.coral,"stand"),n.table(9.5,12.1,7.35,8),n.screen(10.2,7.6,"s"),n.screen(11.3,7.6,"s"),n.chair(10.8,8.5,"n",x.dark),n.person(10.8,8.5,x.coral,"sit","n"),n.bench(9.5,10.1,5.4,6.6),n.theatre(19.4,3.7,"s",me),n.person(18.7,3.9,x.teal,"stand"),n.person(20.15,3.2,x.teal,"stand"),n.person(20.1,2,x.sky,"stand"),n.bench(15.95,16.35,1,4.4),n.wallScreen(22.44,3.4,"w",1.6,1.2,.95,"scan"),n.theatre(26,3.7,"s"),n.bench(28.95,29.35,1,4.2);for(let[l,h]of[19.9,22.1,24.3,26.2].entries())n.bed(h,8.4,"s",[me,null,x.coral,null][l],{monitor:!0,c:x.teal});n.person(21,9.4,x.teal,"stand");for(let[l,h]of[1.6,4.1,6.6,9.1].entries())n.bed(38.7,h,"w",[me,x.coral,null,x.sky][l],{monitor:l<2});for(let[l,h]of[1.6,4.1,6.6].entries())n.bed(30.9,h,"e",[null,me,x.coral][l]);n.desk(34.8,3.2,"s",2),n.chair(34.8,2.6,"s",x.dark),n.person(34.8,2.6,x.leaf,"sit","s"),n.person(37,4.9,x.leaf,"stand"),n.plant(30.2,10.4,1.2),n.chair(37.2,8.2,"e",x.yellow);for(let l=0;l<4;l++)n.recliner(1.3+l*2.2,19.1,"n",l%2?x.violet:x.teal,[me,null,x.coral,me][l]&&l!==0?[me,null,x.coral,me][l]:null);for(let l of[14.8,16.8])n.recliner(1.2,l,"e",x.violet,l>16?me:null);n.desk(4.4,16,"e",1.6),n.chair(3.85,16,"e",x.dark),n.person(3.85,16,x.teal,"sit","e"),n.cabinet(1.2,23.7,"n"),n.stool(1.2,22.9),n.person(1.2,22.9,x.leafD,"sit","s"),n.fridge(4.1,23.6,"n"),n.shelf(5,5.4,20.9,23.9,6),n.shelf(6.6,7,21.4,23.9,6),n.table(7.8,9.4,23.3,23.9),n.table(28.2,31.6,15.4,16.6,.75,x.timber);for(let l=0;l<4;l++)n.chair(28.7+l*.82,15,"s",x.violet),n.chair(28.7+l*.82,17,"n",x.violet);for(let[l,h,c,p]of[[28.7,15,x.violet,"s"],[30.34,15,x.teal,"s"],[31.16,15,x.coral,"s"],[29.52,17,x.leafD,"n"],[31.16,17,x.violet,"n"]])n.person(l,h,c,"sit",p);return n.wallScreen(33.45,15.9,"w",3,.95,1.4,"board"),n.plant(26.7,18,1),n.bench(36.8,39.7,13.75,14.35),n.bench(39.1,39.7,14.6,18),n.bench(33.9,37.6,17.6,18.15),n.analyser(37.4,14.05,"s"),n.analyser(38.5,14.05,"s",.9),n.microscope(34.6,17.85,"n"),n.microscope(35.8,17.85,"n"),n.tubes(36.8,17.85),n.stool(34.6,17.1),n.person(34.6,17.1,x.coral,"sit","s"),n.fridge(38.5,17.7,"n"),n.analyser(39.4,15.6,"w"),n.rack(8.7,21,"s"),e.network(.4,40-.4,11.22,[[2.8,9.1,.8],[11.3,7.5,.8],[35.2,3.2,.8],[33.4,15.9,2.3],[38.5,14,1.4],[28.9,23.4,.8],[35.9,23.4,.8]]),e.outside({door:17,wide:4,sign:22.6}),e.planters(.6,13.4),e.planters(28.6,39.6),e.tree(-1.8,22,1.5),e.tree(-1.8,5,1.3),e.tree(41.9,3,1.4),e.van(41.7,18.6,"s",x.white,x.coral),e.roof({upper:{x0:9.4,x1:40,z0:0,z1:24.4,c:x.teal}}),e.stop("arrive",[17,24.4+5.4],[17,1.6,24.4],{r:17,az:24,el:22,t:[17.6,1.6,24.4-.5]}),e.stop("path",[35.6,16],[37.6,1.1,14.2],{r:8,az:20,el:52,t:[36.9,.8,16]}),e.stop("pet",[14.4,5.3],[11.4,1,3.2],{r:9.5,az:34,el:54,t:[12.5,.9,4.3]}),e.stop("board",[27.3,15.9],[33.4,1.4,15.9],{r:9,az:-34,el:46,t:[30.2,.9,16]}),e.stop("theatre",[17.4,5.5],[19.4,1.1,3.6],{r:10,az:-20,el:50,t:[19.4,1,4]}),e.stop("ward",[34.8,7.4],[38.4,.7,4.4],{r:13,az:8,el:50,t:[34.8,.6,5.4]}),e.stop("radio",[5.1,6.4],[3.6,1.2,3.2],{r:11.5,az:28,el:52,t:[4.8,.9,5]}),e.done()}function k0(){let e=Ws({id:"l1",W:54,D:32,storeys:6,fine:!1}),{K:n,room:s,door:r,box:a,cyl:o}=e,l=s("radio","Radiotherapy room 1",0,9.4,0,8.8,"tile",{short:"Radiotherapy 1",win:!1}),h=s("radio2","Radiotherapy room 2",9.4,18.8,0,8.8,"tile",{short:"Radiotherapy 2",win:!1});s("change","Changing room",0,4,8.8,12,"tile",{short:"Changing"}),s("control","Control room",4,14.8,8.8,12,"vinyl",{short:"Control"}),s("plan","Treatment planning",14.8,18.8,8.8,12,"vinyl",{short:"Planning"}),s("theatre","Complex surgery theatre",18.8,28.8,0,8.4,"vinyl",{short:"Complex surgery",win:!1}),s("scrub","Scrub and preparation",18.8,28.8,8.4,12,"vinyl",{short:"Scrub"}),s("icu","Intensive care",28.8,41.8,0,12,"vinyl");for(let c=0;c<3;c++)s("iso"+(c+1),"Isolation room "+(c+1),41.8+c*4.0667,41.8+(c+1)*4.0667,0,5.6,"vinyl",{short:"Isolation "+(c+1)});s("gal1","Transplant unit",41.8,44.8,5.6,8.6,"vinyl",{zone:"gal",short:""}),s("gal2","Transplant unit gallery",44.8,54,5.6,12,"vinyl",{zone:"gal",short:"Transplant unit"}),s("lock","Air lock",41.8,44.8,8.6,12,"tile"),s("corridor","Main corridor",0,54,12,14.6,"oak",{zone:"hall"}),s("lab","Genomics and pathology",0,13,14.6,22.8,"vinyl",{short:"Genomics lab"}),s("nuclear","Nuclear medicine",0,13,22.8,32,"vinyl"),s("west","West corridor",13,15.4,14.6,32,"oak",{zone:"hall",short:""}),s("command","Command centre",15.4,23.6,14.6,21.8,"vinyl"),s("gap","Passage",23.6,26.4,14.6,21.8,"oak",{zone:"hall",short:""}),s("board","Tumour board hall",26.4,36,14.6,21.8,"oak",{short:"Tumour board"}),s("lobby","Registration and waiting",15.4,36,21.8,32,"oak",{zone:"hall",win:"tall"}),s("east","East corridor",36,38.4,14.6,32,"oak",{zone:"hall",short:""}),s("train","Training and skills lab",38.4,54,14.6,22.8,"oak",{short:"Training"}),s("trials","Day care and clinical trials",38.4,54,22.8,32,"vinyl",{short:"Day care, trials"}),n.bunker(l,1.1,{side:"x1"}),n.bunker(h,1.1,{side:"x0"}),r(25,32,4,{glass:!0}),r(l.gate,8.8,1.3,{c:x.dark}),r(h.gate,8.8,1.3,{c:x.dark,park:"b"}),r(9.4,12,1.7,{c:x.violet}),r(2.6,12,1.1,{shut:!0,c:x.sky}),r(16.8,12,1.1,{shut:!0,c:x.leaf}),r(21.4,12,1.8,{c:x.teal,park:"b"}),r(21.4,8.4,1.8,{c:x.teal,park:"b"}),r(35.3,12,2,{c:x.coral}),r(43.3,12,1.3,{c:x.violet}),r(44.8,10.2,1.3,{c:x.violet,side:1});for(let c=0;c<3;c++)r(41.8+c*4.0667+3.1,5.6,1.2,{c:x.glass,side:1});r(10.4,14.6,1.4,{c:x.coral}),r(13,27.6,1.4,{c:x.sky}),r(20.6,21.8,1.6,{c:x.violet}),r(26.4,18.2,1.7,{c:x.violet}),r(38.4,19.8,1.6,{c:x.leaf}),r(38.4,27.4,1.6,{c:x.teal}),e.structure(),e.stage="furniture",n.reception(18,26.6,"e",4.4);for(let c of[23.6,25.6,27.6,29.6]){n.seats(28.4,c,11,"s",.62);for(let p of[(c|0)%4,5+(c|0)%3,9])n.person(28.4+p*.62,c,p===9?x.coral:me,"sit","s")}n.plant(16.4,31,1.7),n.plant(21.6,31,1.7),n.plant(28.2,31.1,1.7),n.plant(35.2,31.1,1.7),n.wallScreen(31,21.92,"s",2.4,1.1,1.1,"token"),n.linac(3.7,3.4,"s"),n.linac(15.1,3.4,"s"),n.person(4.9,4.9,x.violet,"stand"),n.person(15.1,4.2,me,"lie","n",.97),n.shelf(1.35,1.7,5.2,7,4),n.shelf(17.1,17.45,5.2,7,4),n.table(5,8.2,11.1,11.8),n.table(10.8,14.4,11.1,11.8);for(let c of[5.6,6.8,11.6,12.8,13.9])n.screen(c,11.5,"n");n.chair(6.2,10.6,"s",x.dark),n.chair(12.2,10.6,"s",x.dark),n.person(6.2,10.6,x.violet,"sit","s"),n.person(12.2,10.6,x.violet,"sit","s"),n.table(15.1,18.5,9.1,9.7),n.screen(16,9.3,"s"),n.screen(17.4,9.3,"s"),n.chair(16.6,10.1,"n",x.dark),n.person(16.6,10.1,x.leaf,"sit","n"),n.stool(1,9.8),n.curtain(.3,2,10.6,10.65),n.theatre(23.6,4.2,"s",me),n.robot(22,4.7,"e"),n.console(27.3,2.2,"w"),n.person(26.7,2.2,x.violet,"sit","e"),n.person(24.4,4.6,x.teal,"stand"),n.person(24.6,3.4,x.teal,"stand"),n.person(24.4,2.2,x.sky,"stand"),n.bench(19.2,19.6,1,6),n.wallScreen(28.64,5.4,"w",2.4,1.05,1.2,"scan");for(let c of[24.2,25.4,26.6])n.basinAt(c,8.95,"s");n.bench(27.2,28.5,11.1,11.7);for(let[c,p]of[30.3,32.8,35.3,37.8,40.3].entries())n.bed(p,1.45,"s",[me,x.coral,null,me,x.sky][c],{monitor:!0,c:x.violet});for(let c of[5.4,8.4])n.bed(30.2,c,"e",c<6?me:null,{monitor:!0,c:x.violet}),n.bed(40.4,c,"w",c<6?null:x.coral,{monitor:!0,c:x.violet});n.desk(34.4,6.2,"s",1.7),n.desk(36.3,6.2,"s",1.7),n.chair(34.4,5.6,"s",x.dark),n.chair(36.3,5.6,"s",x.dark),n.person(34.4,5.6,x.teal,"sit","s"),n.person(36.3,5.6,x.teal,"sit","s"),n.person(33.9,3.2,x.violet,"stand"),n.person(38.4,8.2,x.teal,"stand");for(let c=0;c<3;c++){let p=41.8+c*4.0667;n.bed(p+1.6,1.4,"s",[me,x.coral,null][c],{monitor:!0,c:x.sky}),n.chair(p+3.4,1,"w",x.yellow),n.basinAt(p+3.7,2.6,"w"),e.as("clinical",()=>{a(p+.7,p+2.5,2.55,2.75,.3,2.5,x.white,{keep:0})})}n.desk(49.4,9.2,"n",2),n.chair(49.4,9.8,"n",x.dark),n.person(49.4,9.8,x.violet,"sit","n"),n.shelf(53.3,53.7,7,11,6),n.basinAt(42.3,9.4,"e"),n.shelf(44.2,44.6,11.2,11.9,1),n.fridge(52.4,11.5,"n"),n.bench(46,48,11.2,11.8),n.bench(.4,1.1,15.2,22.3);for(let c of[16,17.4,18.8,20.2,21.5])n.analyser(.75,c,"e",.9);n.bench(3.2,8.4,17.3,18.3),n.bench(3.2,8.4,20.2,21.2);for(let c of[3.8,5.2,6.6])n.microscope(c,17.8,"s"),n.tubes(c+.7,17.8),n.analyser(c+.2,20.7,"s",.8);n.stool(4.2,18.8),n.person(4.2,18.8,x.coral,"sit","n"),n.person(6.4,19.4,x.coral,"stand"),n.stool(6.8,16.8),n.person(6.8,16.8,x.teal,"sit","s");for(let c of[9.6,10.5,11.4])n.fridge(c,22.35,"n");n.rack(12.5,21.2,"w"),n.rack(12.5,20.6,"w"),n.cabinet(12.4,18.2,"w"),n.scanner(2.6,27.4,"e",{deep:1.8,c:x.coral}),n.bench(.6,3.6,23.1,23.7),n.cabinet(6,23.45,"s"),n.person(6,24.3,x.leafD,"stand"),n.recliner(9.6,24.2,"s",x.violet,me),n.recliner(11.7,24.2,"s",x.teal),n.table(8.4,11.4,30.9,31.6),n.screen(9.3,31.3,"n"),n.screen(10.5,31.3,"n"),n.chair(9.9,30.4,"s",x.dark),n.person(9.9,30.4,x.coral,"sit","s");for(let c=0;c<3;c++)n.wallScreen(17.1+c*2.4,14.78,"s",2.3,.95,1.4,["map","queue","map"][c]);for(let c of[17.2,19.2])for(let p=0;p<3;p++){let f=17.1+p*2.4;n.desk(f,c,"n",1.7),n.chair(f,c+.6,"n",x.dark),(p+c)%2<1.5&&n.person(f,c+.6,[x.violet,x.teal,x.coral][p],"sit","n")}n.wallScreen(35.85,18.2,"w",4.2,.8,1.9,"board"),e.stage="furniture",n.table(31.6,34,16.9,19.5,.75,x.timber);for(let c=0;c<4;c++)n.chair(31.95+c*.6,16.5,"s",x.violet),n.chair(31.95+c*.6,19.9,"n",x.violet);for(let[c,p,f,m]of[[31.95,16.5,x.violet,"s"],[33.15,16.5,x.teal,"s"],[32.55,19.9,x.coral,"n"],[33.75,19.9,x.leafD,"n"]])n.person(c,p,f,"sit",m);for(let c of[28.2,29.3])n.seats(c,15.4,3,"e"),n.seats(c,19.6,3,"e"),n.person(c,15.4+(c>29?.6:0),x.sky,"sit","e"),n.person(c,20.2,x.leaf,"sit","e");for(let c of[41.2,44.2])n.bed(c,16,"s",c<42?x.sky:null,{c:x.leaf}),n.person(c+.85,16.6,[x.leaf,x.teal][c>42?1:0],"stand");n.person(42.2,17.6,x.violet,"stand"),n.wallScreen(53.84,18.7,"w",2.8,1,1.3,"video"),e.stage="furniture";for(let c of[47.4,48.6,49.8])n.seats(c,17.2,6,"e"),n.person(c,17.8,x.leaf,"sit","e"),n.person(c,19.6,x.teal,"sit","e");n.person(52.6,17,x.violet,"stand");for(let c=0;c<6;c++)n.recliner(40.4+c*2.35,30.6,"n",c%2?x.violet:x.teal,[me,null,x.coral,me,null,x.sky][c]);for(let c=0;c<4;c++)n.recliner(43.2+c*2.5,24.2,"s",c%2?x.teal:x.violet,[null,me,null,x.coral][c]);return n.desk(46.6,27.4,"w",2),n.chair(47.2,27.4,"w",x.dark),n.person(47.2,27.4,x.teal,"sit","w"),n.person(43,29.2,x.teal,"stand"),e.network(.4,54-.4,12.22,[[6.8,11.6,.8],[17.4,9.2,.8],[36.7,6.2,.8],[49.4,9.2,.8],[19.5,14.7,2.3],[35.9,18.2,2.6],[12.5,20.9,1.6]]),e.outside({door:25,wide:5,sign:31}),e.planters(.6,20.6),e.planters(40.4,53.6),e.tree(-1.9,29,1.7),e.tree(-1.9,18,1.5),e.tree(-1.9,6,1.6),e.tree(56,3,1.6),e.tree(56,13,1.5),e.van(55.7,25,"s",x.white,x.coral),e.roof({upper:{x0:18.8,x1:54,z0:0,z1:21.8,c:x.violet}}),e.stop("arrive",[25,32+5.6],[25,2,32],{r:22,az:24,el:22,t:[25.4,2,31]}),e.stop("command",[20.6,20.6],[19.5,1.5,14.8],{r:11,az:14,el:46,t:[19.5,1,17.8]}),e.stop("board",[27.4,18.2],[35.8,1.6,18.2],{r:11.5,az:-36,el:44,t:[31.4,1,18.2]}),e.stop("genomics",[9.6,19.2],[4,1,18.4],{r:12,az:30,el:50,t:[6,.8,18.8]}),e.stop("nuclear",[8,27.6],[3,1,27.4],{r:12,az:32,el:50,t:[6.4,.8,27.2]}),e.stop("theatre",[21.4,6.9],[23.7,1.2,4],{r:11.5,az:-20,el:48,t:[23.6,1,4.4]}),e.stop("icu",[35.3,9.2],[35,.8,2],{r:15,az:8,el:50,t:[35.3,.6,5.4]}),e.stop("transplant",[48.9,4.5],[47.2,.8,1.5],{r:12,az:16,el:54,t:[47.6,.6,5]}),e.stop("training",[45.2,19.6],[41.4,.8,16],{r:14,az:10,el:48,t:[46,.7,18.4]}),e.done()}var kh={l1:k0,l2:z0,l3:B0,l4:O0};var Xs={l1:{no:"L1",name:"Apex centre",place:"Large city",c:"#5B3BD6",w:54/8,d:32/8,storeys:6,up:[18.8/8,54/8,0,21.8/8]},l2:{no:"L2",name:"Cancer hospital",place:"City",c:"#1F8F86",w:40/8,d:24.4/8,storeys:3,up:[9.4/8,40/8,0,24.4/8]},l3:{no:"L3",name:"Day care centre",place:"District town",c:"#D2583C",w:27.8/8,d:18/8,storeys:1},l4:{no:"L4",name:"Screening centre",place:"Village or neighbourhood",c:"#4F7F1F",w:14/8,d:10/8,storeys:1}},V0=[["l1",24,9.5,null,1],["l2",10.5,9.5,0,1],["l2",38,14.5,0],["l3",15.5,18.5,1,1],["l3",4,18,1],["l3",29.5,22.5,2],["l3",41,4.5,2],["l4",11.5,25.5,3,1],["l4",20.8,24.6,3],["l4",20.5,15.8,3],["l4",3.2,25.2,4],["l4",1.6,11.6,4],["l4",8,14.6,4],["l4",25.2,26.6,5],["l4",35.6,26.4,5],["l4",30.2,16.6,5],["l4",43.6,10.4,6],["l4",33.6,2.4,6],["l4",3.6,3.4,1]];function Vh(){let i=[],n="land",s=(d,v,L,w,E,T,_,A,U={})=>{let D={k:d,x:v,y:L,z:w,sx:E,sy:T,sz:_,c:A,st:n,whole:1,...U};return i.push(D),D},r=(d,v,L,w,E,T,_,A)=>s("box",(d+v)/2,(L+w)/2,(E+T)/2,v-d,w-L,T-E,_,A),a=V0.map(([d,v,L,w,E],T)=>({i:T,id:d,x:v,z:L,to:w,first:!!E,...Xs[d]})),o=.62;for(let d of a){let v=d.x-d.w/2,L=d.z-d.d/2,w=v+d.w,E=L+d.d,T=d.i;n="land",r(v-.55,w+.55,0,.08,L-.5,E+.95,"#8FBF63",{o:T}),r(d.x-.28,d.x+.28,.08,.1,E,E+.95,x.paving,{o:T+.4});for(let[K,at]of[[v-.3,L-.2],[w+.3,L+d.d*.4],[v-.3,E+.6],[w+.3,E+.65]].slice(0,d.id==="l4"?2:4))s("cyl",K,.22,at,.07,.3,.07,x.timberD,{o:T+.5}),s("ball",K,.55,at,.5,.52,.5,x.leaf,{o:T+.6}),s("ball",K+.1,.42,at+.08,.36,.34,.36,x.leafD,{o:T+.6});n=d.id;let _=T*10,A=()=>({o:_++});r(v,w,.08,.16,L,E,x.plinth,A());let U=(K,at,it,pt,Ct,Nt)=>{for(let I=Ct;I<Nt;I++){let O=.16+I*o;r(K,at,O,O+o*.3,it,pt,I%2?x.wall:x.wallIn,A()),r(K+.04,at-.04,O+o*.3,O+o*.76,it+.04,pt-.04,x.pane,A());let F=Math.max(2,Math.round((at-K)/.55));for(let b=0;b<=F;b++){let N=K+.05+(at-K-.1)*b/F;r(N-.04,N+.04,O+o*.3,O+o*.76,pt-.045,pt,x.wall,A())}for(let b of[K,at])r(b-(b===at?.045:0),b+(b===K?.045:0),O+o*.3,O+o*.76,(it+pt)/2-.1,(it+pt)/2+.1,x.wall,A());r(K,at,O+o*.76,O+o,it,pt,x.wallIn,A())}let Jt=.16+Nt*o;return r(K-.04,at+.04,Jt,Jt+.06,it-.04,pt+.04,x.white,A()),Jt+.06},D=U(v,w,L,E,0,1),G=v,V=w,R=L,Y=E;d.up&&(G=v+d.up[0],V=v+d.up[1],R=L+d.up[2],Y=L+d.up[3],D=U(G,V,R,Y,1,d.storeys));let nt=Math.floor((V-G-.2)/.42),ot=Math.max(1,Math.floor((Y-R-.2)/.62));for(let K=0;K<ot;K++)for(let at=0;at<nt;at++)s("box",G+.32+at*.42,D+.09,R+.42+K*.62,.38,.02,.5,x.solar,{rx:.18,...A()});r(d.x-.42,d.x+.42,.55,.6,E,E+.4,d.c,A()),r(v+.02,v+.1,.16,D+.34,E-.12,E+.02,d.c,A()),d.id!=="l4"&&(n="land")}n="links";let l={l1:4.2,l2:2.4,l3:1.15,l4:1.05},h=[];for(let d of a)if(d.to!==null){let v=a[d.to],L=[d.x,l[d.id],d.z],w=[v.x+(v.id==="l1"?1:0),l[v.id],v.z-(v.id==="l1"?.6:0)],E=Math.hypot(w[0]-L[0],w[2]-L[2]),T=Math.max(8,Math.round(E*1.3)),_=.8+E*.13,A=U=>[L[0]+(w[0]-L[0])*U,L[1]+(w[1]-L[1])*U+Math.sin(Math.PI*U)*_,L[2]+(w[2]-L[2])*U];h.push([d,v]);for(let U=0;U<T;U++){let D=A(U/T),G=A((U+1)/T),V=G[0]-D[0],R=G[1]-D[1],Y=G[2]-D[2],nt=Math.hypot(V,Y),ot=d.id==="l4"?.05:.08;s("box",(D[0]+G[0])/2,(D[1]+G[1])/2,(D[2]+G[2])/2,Math.hypot(nt,R)+.02,ot,ot,"#F0B429",{m:"wire",ry:Math.atan2(-Y,V),rz:Math.atan2(R,nt),o:d.i*3+U/T})}s("cyl",L[0],(L[1]+.6)/2,L[2],.05,L[1]-.6,.05,x.steel,{o:d.i*3})}for(let d of a)d.id!=="l4"&&s("ball",d.x+(d.id==="l1"?1:0),l[d.id],d.z-(d.id==="l1"?.6:0),.26,.26,.26,"#F0B429",{m:"wire",o:d.i*3+1});let c=d=>{let v=a.find(L=>L.id===d&&L.first);return[v.x,v.z+v.d/2+.75]},[p,f,m]=[c("l4"),c("l3"),c("l2")],u=a[0],y=[{id:"check",open:"l4",at:p,way:[[p[0]-3.4,p[1]+1.4],[p[0]-1.6,p[1]+1],p],up:{r:11,az:14,el:34,t:[p[0],.4,p[1]-1]}},{id:"biopsy",open:"l3",at:f,way:[p,[12.8,25.2+.9],[14.6,23.4],[15.4,21.6],f],up:{r:12,az:-10,el:34,t:[f[0],.6,f[1]-1]}},{id:"plan",open:"l1",at:p,way:[f,[15.4,21.6],[14.6,23.4],[12.8,26.1],p],up:{r:32,az:-6,el:42,t:[17.5,1,18.4]}},{id:"surgery",open:"l2",at:m,way:[p,[12.8,26.1],[14.6,23.4],[14.2,21.2],[12.4,19.6],[11.2,17],[10.8,13.6],m],up:{r:15,az:16,el:36,t:[m[0],.9,m[1]-1.2]}},{id:"treatment",open:"l3",at:f,way:[m,[10.8,13.6],[11.2,17],[12.6,20.2],f],up:{r:13,az:-24,el:34,t:[f[0],.6,f[1]-1]}},{id:"follow",open:"l4",at:p,way:[f,[15.4,21.6],[14.6,23.4],[12.8,26.1],p],up:{r:18,az:12,el:38,t:[p[0]+1.6,.4,p[1]-3.4]}}];return{id:"network",map:!0,W:45,D:28,parts:i,sites:a,links:h,rooms:[],stops:y,staff:[],walls:[],marks:[],stages:[{id:"land",name:"Places on the map",tint:"#7D8BB5"},{id:"l4",name:"Level 4, screening",tint:"#6EC72E"},{id:"l3",name:"Level 3, day care",tint:"#FF8A2B"},{id:"l2",name:"Level 2, hospitals",tint:"#35C481"},{id:"l1",name:"Level 1, apex",tint:"#A06BFF"},{id:"links",name:"One shared record",tint:"#EADF4A"}],windowAt:{land:[1.5,4.4],l4:[4.2,8.4],l3:[8.2,12.2],l2:[12,15.4],l1:[15.2,18.2],links:[18.2,20.6]},sheet:{x0:-2,x1:47,z0:-1.6,z1:28+3.4},wave:[24,9.5],ground:()=>.1,area:0,top:5}}var Gh={network:Vh,...kh};var ye={hold:1.5,wave:21.6,lift:24.6,end:27},G0={ground:[1.5,3],floor:[2.9,4.9],walls:[4.6,11],open:[10.4,12.4],furniture:[12,14.6],clinical:[14.2,16.2],tech:[15.8,17.6],outside:[17.2,18.9],roof:[18.7,20.6]};function Xh(i,t=H0()){var s;let e={},n=i.windowAt||G0;for(let r of i.parts)(e[s=r.st]??(e[s]=[])).push(r);for(let r in e){let a=e[r];a.forEach((h,c)=>{h.key=h.o??c*.05}),a.sort((h,c)=>h.key-c.key);let[o,l]=n[r];a.forEach((h,c)=>{h.t0=o+(l-o)*(c/Math.max(1,a.length-1))+t()*.12,h.dur=.55+t()*.3,h.t1=h.t0+h.dur;let p=t()*6.283,f=.6+t()*2.2;h.fx=Math.cos(p)*f,h.fz=Math.sin(p)*f,h.fy=3.2+t()*2.6,h.sp=(t()-.5)*2.4,h.sh=.965+t()*.07,h.d=Math.hypot(h.x-i.wave[0],h.z-i.wave[1])*1.55/Math.hypot(i.W,i.D)})}return i}function H0(i=7){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ze=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),en=i=>(i=Ze(i),i*i*i*(i*(6*i-15)+10)),We={x:0,y:0,z:0,rx:0,ry:0,rz:0,k:1,sy:1},W0=1.5;function Rl(i,t,e=0,n=0){if(t<i.t0)return null;let s=Ze((t-i.t0)/i.dur),r=1-(1-s)**3;if(We.x=i.x+i.fx*(1-r),We.z=i.z+i.fz*(1-r),We.y=i.y+i.fy*(1-r)**1.3,We.rx=i.rx||0,We.rz=i.rz||0,We.ry=(i.ry||0)+i.sp*(1-r),We.k=.35+.65*Math.min(1,s*2.2),We.sy=i.sy,n>0&&!i.keep&&i.m!=="wire"&&!i.lift&&!i.whole&&i.st!=="outside"&&s>=1){let a=.3+3+(W0-3)*en(n),o=i.y-i.sy/2;if(o>=a-.005)return null;o+i.sy>a&&i.k==="box"&&!i.rx&&!i.rz&&(We.sy=a-o,We.y=o+We.sy/2)}if(i.can&&n>0){let a=en(n*1.5);if(a>=.999)return null;We.k*=1-a}if(i.lift&&e>0){let a=en(Ze(e*1.35-i.d*.22));if(a>=.999)return null;We.y+=a*5,We.k*=1-a}return We}var Wh=new WeakMap;function Il(i,t,e){let n=Wh.get(e);n||Wh.set(e,n=Object.fromEntries(e.stages.map(a=>[a.id,a.tint])));let s=en((t-ye.wave-i.d)/.7),r=t<i.t1?.25+.75*Ze((t-i.t0)/i.dur):Math.exp(-(t-i.t1)*2.6);return[s,s>0?r*(1-s):r<.01?0:r,n[i.st]]}function qh(i){let t=i.sheet,e=[],n=(a,o,l,h,c,p,f=e)=>{for(let m of[a,o])for(let u of[l,h])for(let y of[c,p])f.push([m,u,y])};n(t.x0,t.x1,0,0,t.z0,t.z1),i.map||n(0,i.W,0,4,0,i.D);for(let a of i.parts)(a.st==="outside"||i.map)&&a.y+a.sy/2>1.5&&n(a.x-a.sx/2,a.x+a.sx/2,a.y-a.sy/2,a.y+a.sy/2,a.z-a.sz/2,a.z+a.sz/2);let s=i.parts.filter(a=>a.lift&&a.y>.3+4.5),r=[];if(s.length){let a=(o,l)=>s.reduce((h,c)=>o(h,c[l]+(o===Math.min?-1:1)*c["s"+l]/2),o===Math.min?1e9:-1e9);n(a(Math.min,"x"),a(Math.max,"x"),4,5,a(Math.min,"z"),a(Math.max,"z"),r),i.rise=a(Math.max,"y")-4}return{low:e,top:r}}function Yh(i,t,e,n,s,r,a=.12){let o=(m,u)=>m[0]*u.x+m[1]*u.y+m[2]*u.z,l=m=>{let u=-1/0,y=0;for(let g of i)u=Math.max(u,m(g));for(let g of i)y+=Math.exp((m(g)-u)/a);return u+a*Math.log(y)},h=l(m=>o(m,t)-s*o(m,n)),c=l(m=>-o(m,t)-s*o(m,n)),p=l(m=>o(m,e)-r*o(m,n)),f=l(m=>-o(m,e)-r*o(m,n));return[(h-c)/2,(p-f)/2,Math.min(-(h+c)/(2*s),-(p+f)/(2*r))]}var Xe="#FFFFFF",Zh="rgba(255,255,255,.55)",$h="rgba(255,255,255,.12)",Ja="#2B1190",qs=(i,t=600)=>`${t} ${i}px Inter, "Helvetica Neue", Arial, sans-serif`,X0={network:"Distributed cancer care network",l1:"Level 1, apex centre",l2:"Level 2, cancer hospital",l3:"Level 3, day care centre",l4:"Level 4, screening centre"};function Jh(i,t=2048){let e=i.sheet,n=t/(e.x1-e.x0),s=document.createElement("canvas"),r=Math.max(1,(e.x1-e.x0)/24);s.width=t,s.height=Math.round((e.z1-e.z0)*n);let a=s.getContext("2d"),o=u=>(u-e.x0)*n,l=u=>(u-e.z0)*n;a.fillStyle=Ja,a.fillRect(0,0,s.width,s.height),a.lineCap="square";let h=(u,y,g,d,v,L,w=[])=>{a.strokeStyle=L,a.lineWidth=v*n,a.setLineDash(w.map(E=>E*n)),a.beginPath(),a.moveTo(o(u),l(y)),a.lineTo(o(g),l(d)),a.stroke()},c=(u,y,g,d,v=Xe,L="center",w=600,E=0)=>{a.save(),a.translate(o(y),l(g)),a.rotate(E),a.font=qs(d*n,w),a.fillStyle=v,a.textAlign=L,a.textBaseline="middle",a.fillText(u,0,0),a.restore()};for(let u=Math.ceil(e.x0);u<e.x1;u++)h(u,e.z0,u,e.z1,(u%5?.012:.022)*r**.5,$h);for(let u=Math.ceil(e.z0);u<e.z1;u++)h(e.x0,u,e.x1,u,(u%5?.012:.022)*r**.5,$h);if(i.map)return m(),s;a.setLineDash([]),a.lineWidth=.018*n*r**.5,a.strokeStyle=Zh;for(let u of i.parts)!/furniture|clinical|outside/.test(u.st)||u.m||u.can||u.y-u.sy/2>.3+1||u.sx<.2&&u.sz<.2||(u.k==="box"?a.strokeRect(o(u.x-u.sx/2),l(u.z-u.sz/2),u.sx*n,u.sz*n):u.sx>.24&&(a.beginPath(),a.arc(o(u.x),l(u.z),u.sx/2*n,0,7),a.stroke()));a.fillStyle="rgba(255,255,255,.34)";for(let u of i.parts)u.solid&&u.y<.3+.5&&a.fillRect(o(u.x-u.sx/2)-1,l(u.z-u.sz/2)-1,u.sx*n+2,u.sz*n+2);for(let u of i.walls){let y=u.holes.map(w=>[w.a,w.b]).sort((w,E)=>w[0]-E[0]),g=[],d=u.th*r**.35,v=u.a;for(let[w,E]of y)w>v&&g.push([v,w]),v=E;v<u.b&&g.push([v,u.b]),a.fillStyle=Xe;for(let[w,E]of g)u.ax==="x"?a.fillRect(o(w),l(u.line-d/2),(E-w)*n,d*n):a.fillRect(o(u.line-d/2),l(w),d*n,(E-w)*n);let L=(w,E,T,_,A,U)=>u.ax==="x"?h(w,u.line+T,E,u.line+T,_,A,U):h(u.line+T,w,u.line+T,E,_,A,U);for(let w of u.holes)w.win?(L(w.a,w.b,-d/2,.025*r**.5,Xe),L(w.a,w.b,d/2,.025*r**.5,Xe)):w.leaf?L(w.leaf[0],w.leaf[1],w.s*(d/2+.08),.05,Xe):L(w.a,w.b,0,.03*r**.5,Xe,w.glass?[.2,.12]:[])}for(let u of i.rooms){if(!u.short)continue;let y=(u.x0+u.x1)/2,g=u.d<3&&u.w>8,d=(u.z0+u.z1)/2,v=Math.min(.34*r**.75,u.d*.2),L=u.id==="toilet"?v*.8:v;a.font=qs(100);let w=Math.min(L,(u.w-.35)/a.measureText(u.short).width*100),E=Math.max(.17,w);if(g){c(u.short,y,d,E);continue}a.font=qs(E*n);let T=a.measureText(u.short).width,_=`${u.w.toFixed(1)} x ${u.d.toFixed(1)} m`;a.font=qs(E*.78*n,500);let A=Math.max(T,a.measureText(_).width)+.2*n;a.fillStyle=Ja,a.fillRect(o(y)-A/2,l(d-E*.95),A,E*2.5*n),c(u.short,y,d-E*.15,E),c(_,y,d+E*.98,E*.78,"rgba(255,255,255,.8)","center",500)}let p=(u,y,g,d,v,L)=>{h(u,y,g,d,.02*r,Zh);let w=u===g;for(let[E,T]of[[u,y],[g,d]])w?h(E-.15,T,E+.15,T,.03*r,Xe):h(E,T-.15,E,T+.15,.03*r,Xe);w?c(v,u+L*r,(y+d)/2,.34*r,Xe,"center",600,-Math.PI/2):c(v,(u+g)/2,y+L*r,.34*r)};return p(0,-.9,i.W,-.9,`${i.W.toFixed(1)} m`,-.36),p(i.W+.8,0,i.W+.8,i.D,`${i.D.toFixed(1)} m`,.4),f(X0[i.id],"An invented centre. Not a design to build from.",`${i.rooms.filter(u=>u.name&&!/orridor|Passage/.test(u.name)).length} rooms, ${Math.round(i.area).toLocaleString("en-IN")} square metres${i.storeys>1?" on this floor":""}, one square is 1 m`,Math.min(r,1.9)),s;function f(u,y,g,d){let v=7.4*d,L=1.9*d,w=e.x1-v-.5*d,E=e.z1-L-.45*d;a.setLineDash([]),a.fillStyle=Ja,a.fillRect(o(w),l(E),v*n,L*n),a.strokeStyle=Xe,a.lineWidth=.03*n*d,a.strokeRect(o(w),l(E),v*n,L*n);let T=(_,A,U)=>(a.font=qs(100,U),Math.min(A,(v-.6*d)/a.measureText(_).width*100));c(u,w+.3*d,E+.5*d,T(u,.52*d,700),Xe,"left",700),c(y,w+.3*d,E+1.02*d,T(y,.27*d,500),Xe,"left",500),c(g,w+.3*d,E+1.45*d,T(g,.23*d,500),"rgba(255,255,255,.8)","left",500)}function m(){let u=(y,g,d,v=[])=>{a.strokeStyle=d,a.lineWidth=g*n,a.lineCap="round",a.lineJoin="round",a.setLineDash(v.map(L=>L*n)),a.beginPath(),a.moveTo(o(y[0][0]),l(y[0][1]));for(let L=1;L<y.length-1;L++){let w=L===y.length-2?y[L+1]:[(y[L][0]+y[L+1][0])/2,(y[L][1]+y[L+1][1])/2];a.quadraticCurveTo(o(y[L][0]),l(y[L][1]),o(w[0]),l(w[1]))}y.length===2&&a.lineTo(o(y[1][0]),l(y[1][1])),a.stroke()};u([[15,e.z0],[17,3],[16,7],[18.6,11.4],[23,14.2],[24,18],[23.4,22],[27.4,23.4],[32,26],[33,e.z1]],1.5,"#3A2BB8"),u([[15,e.z0],[17,3],[16,7],[18.6,11.4],[23,14.2],[24,18],[23.4,22],[27.4,23.4],[32,26],[33,e.z1]],1.2,"#4338C9");for(let[y,g]of i.links){let d=[y.x,y.z+y.d/2+.9],v=[g.x,g.z+g.d/2+.9],L=[(d[0]+v[0])/2+(d[1]-v[1])*.12,(d[1]+v[1])/2+(v[0]-d[0])*.12],w=y.id==="l4"?.26:.42;u([d,L,v],w,"rgba(255,255,255,.34)"),u([d,L,v],w*.12,Ja,[.35,.35])}a.setLineDash([]);for(let y of i.sites){let g=y.z+y.d/2+1.5,d={l1:.72,l2:.6,l3:.52,l4:.42}[y.id];c(y.first?y.place:y.id==="l4"?"":y.place,y.x,g,d,"rgba(255,255,255,.88)","center",600)}c("N",e.x1-1.4,e.z0+1.1,.7),h(e.x1-1.4,e.z0+1.7,e.x1-1.4,e.z0+3,.06,Xe),h(e.x1-1.4,e.z0+1.7,e.x1-1.65,e.z0+2.1,.06,Xe),h(e.x1-1.4,e.z0+1.7,e.x1-1.15,e.z0+2.1,.06,Xe),f("Distributed cancer care network","An invented region with invented centres.","1 apex centre, 2 cancer hospitals, 4 day care centres, 12 screening centres",1.35)}}var Pl={"name-l1":["\u0928\u092E\u0942\u0928\u093E \u0915\u0948\u0902\u0938\u0930 \u0938\u0902\u0938\u094D\u0925\u093E\u0928","Sample Cancer Institute"],"name-l2":["\u0928\u092E\u0942\u0928\u093E \u0915\u0948\u0902\u0938\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Sample Cancer Hospital"],"name-l3":["\u0928\u092E\u0942\u0928\u093E \u0921\u0947 \u0915\u0947\u092F\u0930 \u0915\u0947\u0902\u0926\u094D\u0930","Sample Day Care Centre"],"name-l4":["\u0928\u092E\u0942\u0928\u093E \u091C\u093E\u0901\u091A \u0915\u0947\u0902\u0926\u094D\u0930","Sample Screening Centre"]};function Kh(i,t=1.6){let e=document.createElement("canvas"),n=e.getContext("2d");e.height=288,e.width=Math.max(64,Math.round(288*t));let s=e.width,r=288,a=c=>{n.fillStyle=c,n.fillRect(0,0,s,r)},o=(c,p,f,m,u,y=700,g="center")=>{n.font=`${y} ${m}px Inter, "Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", Arial, sans-serif`;let d=n.measureText(c).width;g==="center"&&d>s*.92&&(n.font=n.font.replace(/[\d.]+px/,m*s*.92/d+"px")),n.fillStyle=u,n.textAlign=g,n.textBaseline="middle",n.fillText(c,p,f)},l=(c,p,f,m,u)=>{n.fillStyle=u,n.fillRect(c,p,f,m)},h=(c,p,f,m)=>{n.fillStyle="#D9B08C",n.beginPath(),n.arc(c,p-f*.55,f*.38,0,7),n.fill(),n.fillStyle=m,n.beginPath(),n.ellipse(c,p+f*.55,f*.72,f*.62,0,Math.PI,0),n.fill()};if(Pl[i])a("#4500C8"),l(s/2-10,24,20,60,"#EADF4A"),l(s/2-30,44,60,20,"#EADF4A"),o(Pl[i][0],s/2,140,54,"#fff"),o(Pl[i][1],s/2,218,50,"#fff",600);else if(i==="token")a("#0D2B3A"),o("Now serving",s/2,46,34,"#8FE3FF",600),o("27",s/2,146,130,"#fff"),o("Room 1",s/2,246,38,"#EADF4A",600);else if(i==="video")a("#12324A"),h(s/2,150,110,"#2FA39A"),l(s*.72,r*.66,s*.24,r*.28,"#1E4B6B"),h(s*.84,r*.84,34,"#E8745A"),l(12,12,12,12,"#7CFFB2");else if(i==="cctv"){a("#10202B");for(let c of[8,s/2+4])l(c,8,s/2-12,r-16,"#1D3A4A"),l(c+26,r*.62,s/2-70,26,"#2FA39A"),h(c+60,r*.56,34,"#E9A23B"),l(c+(s/2-12)*.62,30,46,r*.42,"#C9D4DC");l(20,20,10,10,"#7CFFB2"),l(s/2+16,20,10,10,"#7CFFB2")}else if(i==="scan"||i==="board"){a("#0E1524");let c=i==="board"?.46:.62;for(let p=0;p<2;p++){let f=s*(c/4+p*c/2)+8,m=Math.min(s*c*.2,r*.36);n.fillStyle="#3A4658",n.beginPath(),n.ellipse(f,r/2,m,m*.8,0,0,7),n.fill(),n.fillStyle="#7E8CA3";for(let u of[-1,1])n.beginPath(),n.ellipse(f+u*m*.42,r/2,m*.28,m*.48,0,0,7),n.fill();n.fillStyle="#D5DCE8",n.beginPath(),n.arc(f,r/2+m*.5,m*.14,0,7),n.fill(),n.strokeStyle="#EADF4A",n.lineWidth=5,n.beginPath(),n.arc(f+m*.44,r/2-m*.1,m*.17,0,7),n.stroke()}if(i==="board"){let f=s*.52,m=(s-f-16)/2;for(let u=0;u<4;u++){let y=f+u%2*(m+8),g=12+(u>>1)*134;l(y,g,m,126,"#1E4B6B"),n.save(),n.beginPath(),n.rect(y,g,m,126),n.clip(),h(y+m/2,g+74,58,["#5B3BD6","#2FA39A","#E8745A","#6EA732"][u]),n.restore()}}else for(let p=0;p<5;p++)l(s*.68,40+p*46,s*(.26-p%3*.05),14,p===1?"#EADF4A":"#5C6C84")}else if(i==="map"){a("#0F2036"),n.strokeStyle="#EADF4A",n.lineWidth=3;let c=[[.5,.36,15],[.22,.4,11],[.8,.5,11],[.32,.72,8],[.1,.7,8],[.62,.84,8],[.9,.2,8]];for(let[p,f]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]])n.beginPath(),n.moveTo(c[p][0]*s,c[p][1]*r),n.lineTo(c[f][0]*s,c[f][1]*r),n.stroke();for(let[p,[f,m,u]]of c.entries())n.fillStyle=p?p<3?"#2FA39A":"#E8745A":"#A06BFF",n.beginPath(),n.arc(f*s,m*r,u,0,7),n.fill()}else if(i==="queue"){a("#0F2036");for(let c=0;c<6;c++)l(18,20+c*44,22,22,["#7CFFB2","#7CFFB2","#EADF4A","#7CFFB2","#FF8A2B","#7CFFB2"][c]),l(56,24+c*44,s*(.62-c%3*.1),14,"#8FA6C4"),l(s*.82,24+c*44,s*.12,14,"#4E6180")}return e}var Ll=Math.PI/180,Qh="#E9E6F5";function Dl(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=[],s=new Array(e).fill(0);for(let c=0;c<e-1;c++)n.push((i[c+1][1]-i[c][1])/(i[c+1][0]-i[c][0]));for(let c=1;c<e-1;c++)if(n[c-1]*n[c]>0){let p=i[c+1][0]-i[c][0],f=i[c][0]-i[c-1][0],m=2*p+f,u=p+2*f;s[c]=(m+u)/(m/n[c-1]+u/n[c])}let r=0;for(;i[r+1][0]<=t;)r++;let a=i[r+1][0]-i[r][0],o=(t-i[r][0])/a,l=o*o,h=l*o;return(2*h-3*l+1)*i[r][1]+(h-2*l+o)*a*s[r]+(3*l-2*h)*i[r+1][1]+(h-l)*a*s[r+1]}var q0=[[1,0],[4.8,-34],[11,-64],[16.5,-8],[21,28],[24.4,26],[27,10]],Y0=[[1,89.9],[4.8,50],[11,41],[16.5,44],[21,25],[24.4,25],[27,42]],Z0=[[1,0],[5,-22],[12,-30],[18,10],[24,14],[27,0]],$0=[[1,89.9],[5,50],[12,42],[18,36],[27,46]],J0=[[1,9],[4.8,33],[27,33]];function jh(i,{onFrame:t,small:e}){let n=new Ya({canvas:i,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=_i,n.shadowMap.autoUpdate=!1,n.toneMapping=Ps,n.toneMappingExposure=1;let s=new us;s.background=new ne(Qh);let r=new ze(33,1,.1,900),a=new Is("#FFF4E4",2.5);a.castShadow=!0,a.shadow.mapSize.set(e?1536:2560,e?1536:2560),a.shadow.bias=-4e-4,a.shadow.normalBias=.03,a.shadow.radius=3,s.add(a,a.target,new Es("#FFFFFF","#B9B2DC",1.75));let o={box:new ei(1,1,1),cyl:new bs(.5,.5,1,e?16:24),ball:new Wi(.5,e?16:24,e?12:16)},l={std:new Hn({roughness:.82}),glass:new Hn({roughness:.15,transparent:!0,opacity:.34,depthWrite:!1}),glow:new kn({toneMapped:!1})},h=new Pe(new Gn(400,400),new kn({color:Qh,toneMapped:!1}));h.rotation.x=-Math.PI/2,h.position.y=-.02,s.add(h);let c=new Hn({roughness:.95}),p=new Pe(new Gn(1,1),c);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,s.add(p);let f=1,m=1,u=[],y=[],g=-1,d=0,v,L={low:[],top:[]},w=[],E=[],T=[],_=new pn,A,U,D,G,V=new ne("#D9D7E2"),R={t:0,playing:!1,roof:0,cut:0,roofTo:null,cutTo:null,mode:"build",shiftTo:0,walk:0,walkTo:0,eye:1.6,dAz:0,dEl:0,zoom:1,yaw:0,pitch:0,dirty:!0,moved:!0},Y=new pe,nt=new Ve,ot=new gn(0,0,0,"YXZ"),K=new J,at=new J,it=new ne,pt=new ne,Ct=(et,C)=>v.ground(et,C),Nt={};function Jt(et){for(let _t of E)s.remove(_t.mesh),_t.mesh.dispose();for(let _t of T)s.remove(_t.mesh),_t.mesh.material.map.dispose(),_t.mesh.material.dispose(),_t.mesh.geometry.dispose();E=[],T=[],s.remove(_),_=new pn,s.add(_),v=Nt[et]??(Nt[et]=Xh(Gh[et]()));let C={};for(let _t of v.parts){if(_t.set=0,_t.real=new ne(_t.c).multiplyScalar(_t.m?1:_t.sh),_t.board){let Zt=new Pe(new Gn(1,1),new kn({map:I(Kh(_t.board,Math.max(_t.sx,_t.sz)/_t.sy)),toneMapped:!1}));s.add(Zt),T.push({p:_t,mesh:Zt})}let wt=_t.k+":"+(_t.m==="glass"?"glass":_t.m?"glow":"std");(C[wt]??(C[wt]=[])).push(_t)}for(let _t in C){let[wt,Zt]=_t.split(":"),ce=C[_t],ue=new Hi(o[wt],l[Zt],ce.length);ue.instanceMatrix.setUsage(sl),ue.castShadow=Zt==="std",ue.receiveShadow=Zt==="std",ue.frustumCulled=!1,Zt==="glass"&&(ue.renderOrder=2);for(let $e=0;$e<ce.length;$e++)ue.setColorAt($e,V);s.add(ue),E.push({mesh:ue,list:ce})}L=qh(v);let q=v.sheet;p.scale.set(q.x1-q.x0,q.z1-q.z0,1),p.position.set((q.x0+q.x1)/2,0,(q.z0+q.z1)/2),c.map?.dispose(),c.map=I(Jh(v,e?2048:3072)),c.needsUpdate=!0;let rt=v.W/2,dt=v.D/2,ft=Math.hypot(v.W,v.D)/2+5;a.position.set(rt+ft*.95,ft*2,dt+ft*1.07),a.target.position.set(rt,0,dt);let bt=a.shadow.camera;bt.left=-ft,bt.right=ft,bt.top=ft,bt.bottom=-ft,bt.near=1,bt.far=ft*5,bt.updateProjectionMatrix();let kt=new Hn({color:"#D9B08C",roughness:.8}),mt=(_t,wt)=>{let Zt=new pn,ce=wt==="sit",ue=ce?.66:1.4,$e=new Pe(new Ms(.17,ue-.34,6,18),new Hn({color:_t,roughness:.8})),qn=new Pe(new Wi(.135,20,16),kt);return wt==="lie"?($e.rotation.x=Math.PI/2,$e.position.set(0,0,.12),qn.position.set(0,.04,-.74)):($e.position.y=(ce?.47:.02)+ue/2,qn.position.y=(ce?.47:.02)+ue+.16),$e.castShadow=qn.castShadow=$e.receiveShadow=!0,Zt.add($e,qn),Zt};for(let _t of v.staff){let wt=mt(_t.c,_t.pose);wt.position.set(_t.x,.3+(_t.pose==="lie"?_t.lift?_t.lift+.12:.8:0),_t.z),_t.pose==="lie"&&(wt.rotation.y={s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2}[_t.dir]),_.add(wt)}A=mt("#EADF4A","stand"),v.map&&A.scale.setScalar(.85),_.add(A),G=v.stops.map(_t=>{let wt=_t.way.map(([Zt,ce])=>new J(Zt,0,ce));return new ws(wt,!1,"centripetal")});let Ht=[];return y=[],G.forEach((_t,wt)=>{let Zt=_t.getLength(),ce=Math.floor(Zt/.38);for(let ue=0;ue<ce;ue++)Ht.push(_t.getPointAt(ue/ce)),y.push(wt)}),u=Ht,g=-1,U?.dispose(),U=new Hi(new Ss(v.map?.1:Math.min(.09,.04+v.W*.001),14).rotateX(-Math.PI/2),new kn({color:"#4500C8",toneMapped:!1}),Ht.length),U.frustumCulled=!1,_.add(U),R.moved=R.dirty=!0,v}function I(et){let C=new xs(et);return C.colorSpace=Be,C.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),C}function O(){let et=R.t,C=0,q={};for(let ft of v.parts)et>=ft.t1&&(C++,q[ft.st]=(q[ft.st]||0)+1);let rt=R.roof===0&&R.cut===0;for(let{mesh:ft,list:bt}of E){let kt=!1;for(let mt=0;mt<bt.length;mt++){let Ht=bt[mt];if(rt){let ue=et<Ht.t0?1:et>=Ht.t1+2&&et<ye.wave?2:0;if(ue&&Ht.set===ue)continue;Ht.set=ue}else Ht.set=0;kt=!0;let _t=Rl(Ht,et,R.roof,R.cut);if(!_t){Y.makeScale(0,0,0),ft.setMatrixAt(mt,Y);continue}K.set(_t.x,_t.y,_t.z),ot.set(_t.rx,_t.ry,_t.rz),nt.setFromEuler(ot),at.set(Ht.sx*_t.k,_t.sy*_t.k,Ht.sz*_t.k),ft.setMatrixAt(mt,Y.compose(K,nt,at));let[wt,Zt,ce]=Il(Ht,et,v);it.copy(V).lerp(Ht.real,wt),Zt>0&&it.lerp(pt.set(ce),Zt),ft.setColorAt(mt,it)}kt&&(ft.instanceMatrix.needsUpdate=!0,ft.instanceColor.needsUpdate=!0)}for(let{p:ft,mesh:bt}of T){let kt=Rl(ft,et,R.roof,R.cut),mt=kt&&Il(ft,et,v)[0]>.5;if(bt.visible=!!mt,!mt)continue;let Ht=ft.face||"s",_t=(ft.sx<ft.sz?ft.sx:ft.sz)/2+.003;bt.position.set(kt.x+(Ht==="e"?_t:Ht==="w"?-_t:0),kt.y,kt.z+(Ht==="s"?_t:Ht==="n"?-_t:0)),bt.rotation.set(0,{s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2}[Ht],0),bt.scale.set(ft.sx<ft.sz?ft.sz:ft.sx,kt.sy,1)}let dt=en((et-ye.wave-1.2)/1.2);return _.children.forEach(ft=>{ft!==U&&ft!==A&&ft.scale.setScalar(Math.max(.001,dt)),ft.visible=dt>0}),n.shadowMap.needsUpdate=!0,{landed:C,per:q}}function F(et){et!==g&&(g=et,u.forEach((C,q)=>{let rt=y[q]===et||y[q]===et+1;U.setMatrixAt(q,rt?Y.makeTranslation(C.x,Ct(C.x,C.z)+.02,C.z):Y.makeScale(0,0,0))}),U.instanceMatrix.needsUpdate=!0)}let b={pos:new J,q:new Ve,fov:33},N=new J,k=new J,z=new J,Z=(et,C,q)=>{Y.lookAt(et,C,q),b.q.setFromRotationMatrix(Y)};function lt(et,C,q,rt,dt,ft,bt){C=Ze(C+R.dEl,8,89.9),et=(et+R.dAz)*Ll;let kt=C*Ll;q*=R.zoom,k.set(rt,dt,ft),b.pos.set(rt+q*Math.cos(kt)*Math.sin(et),dt+q*Math.sin(kt),ft+q*Math.cos(kt)*Math.cos(et)),b.fov=bt;let mt=en((90-C)/25);z.set(0,0,-1).applyAxisAngle(N.set(0,1,0),et).lerp(N.set(0,1,0),mt).normalize(),Z(b.pos,k,z)}let X=()=>{let et=r.aspect;return et>=1.7?1:(1.7/et)**.86},$=new J,xt=new J,vt=new J;function W(et){let C=(v.rise||0)*en((et-17)/2.2)*(1-en(R.roof));return w=L.low.concat(L.top.map(([q,rt,dt])=>[q,rt>4.5?rt-1+C:1,dt])),w}function ct(et){let C=Math.exp(Dl(J0.map(([mt,Ht])=>[mt,Math.log(Ht)]),et)),q=Math.tan(C*Ll/2),rt=f<760?10:26;lt(Dl(v.map?Z0:q0,et),Dl(v.map?$0:Y0,et),10,0,0,0,C),$.set(1,0,0).applyQuaternion(b.q),xt.set(0,1,0).applyQuaternion(b.q),vt.set(0,0,-1).applyQuaternion(b.q);let[dt,ft,bt]=Yh(W(et),$,xt,vt,q*r.aspect*(1-2*(Math.abs(d)+rt)/f),q*(1-2*rt/m)),kt=v.W/2*vt.x+.3*vt.y+v.D/2*vt.z;b.pos.set(0,0,0).addScaledVector($,dt).addScaledVector(xt,ft).addScaledVector(vt,kt-(kt-bt)*R.zoom)}function Ot(et){let C=Ze(Math.ceil(et-1e-6),0,G.length-1),q=C===0?1:Ze(et-(C-1));return[C,q]}function Mt(et,C){let[q,rt]=Ot(et),dt=G[q].getPointAt(Ze(rt,0,1));return C.set(dt.x,Ct(dt.x,dt.z),dt.z),[q,rt]}let It=(et,C)=>Math.atan2(-et,-C),Bt=(et,C,q)=>et+Math.atan2(Math.sin(C-et),Math.cos(C-et))*q,Tt=et=>{let C=v.stops[et],q=Ct(...C.at),rt=C.look[0]-C.at[0],dt=C.look[2]-C.at[1];return[It(rt,dt),Math.atan2(.3+C.look[1]-q-R.eye,Math.hypot(rt,dt))]};function B(){let[et,C]=Mt(R.walk,b.pos);b.pos.y+=R.eye;let q,rt;if(C>=1||et===0)[q,rt]=Tt(et);else{let dt=G[et].getTangentAt(Ze(C,.001,.999)),ft=It(dt.x,dt.z),bt=Tt(et-1),kt=Tt(et),mt=en(C/.22),Ht=en((C-.7)/.3);q=Bt(Bt(bt[0],ft,mt),kt[0],Ht),rt=(bt[1]*(1-mt)-.06*mt)*(1-Ht)+kt[1]*Ht}ot.set(Ze(rt+R.pitch,-1.2,1.2),q+R.yaw,0),b.q.setFromEuler(ot),b.fov=r.aspect<1?78:62}let Gt=et=>v.stops[Ze(et,0,v.stops.length-1)].up;function Pt(){let et=Math.floor(R.walk),C=en(R.walk-et),q=Gt(et),rt=Gt(et+1),dt=(kt,mt)=>kt+(mt-kt)*C,ft=X()**.7*(1.1+.14*Ze(1-R.walk)),bt=Math.sin(Math.PI*C)*3;lt(dt(q.az,rt.az),dt(q.el,rt.el),(dt(q.r,rt.r)+bt)*ft,dt(q.t[0],rt.t[0]),(v.map?0:.3)+dt(q.t[1],rt.t[1]),dt(q.t[2],rt.t[2]),38)}let Ft={pos:new J,q:new Ve,fov:33},yt={pos:new J,q:new Ve,fov:33},Kt=1;function zt(et=1.3){yt.pos.copy(Ft.pos),yt.q.copy(Ft.q),yt.fov=Ft.fov,Kt=0,qt=et,R.dirty=!0}let qt=1.3;function P(et){if(R.mode==="eye"?B():R.mode==="stops"?Pt():R.mode==="plan"?ct(0):ct(R.t),Kt<1){Kt=Math.min(1,Kt+et/qt);let C=en(Kt);Ft.pos.lerpVectors(yt.pos,b.pos,C),Ft.q.slerpQuaternions(yt.q,b.q,C),Ft.fov=yt.fov+(b.fov-yt.fov)*C,R.dirty=!0}else Ft.pos.copy(b.pos),Ft.q.copy(b.q),Ft.fov=b.fov;r.position.copy(Ft.pos),r.quaternion.copy(Ft.q),Math.abs(r.fov-Ft.fov)>1e-4&&(r.fov=Ft.fov),r.near=R.mode==="eye"?.08:Math.max(.3,Ft.pos.y*.02),Math.abs(R.shiftTo-d)>.3?(d+=(R.shiftTo-d)*Math.min(1,et*5),R.dirty=!0):d=R.shiftTo,d?r.setViewOffset(f,m,-d,0,f,m):r.view&&r.clearViewOffset(),r.updateProjectionMatrix()}let M=(et,C,q,rt)=>{if(C===null||Math.abs(R[et]-C)<1e-4)return;let dt=Math.sign(C-R[et])*rt*q;R[et]=Math.abs(C-R[et])<=Math.abs(dt)?C:R[et]+dt,R.moved=!0},Q={landed:0,per:{}};function St(et){if(R.playing&&(R.t=Math.min(ye.end,R.t+et),R.moved=!0,R.mode==="build"&&(R.roof=gt((R.t-ye.lift)/1.3),R.cut=gt((R.t-ye.lift-.8)/1.3),R.roofTo=R.cutTo=null),R.t>=ye.end&&(R.playing=!1)),M("roof",R.roofTo,.8,et),M("cut",R.cutTo,.9,et),R.walk!==R.walkTo){let q=Ot(R.walkTo>R.walk?R.walk+1e-4:R.walk-1e-4)[0],rt=G[Math.max(1,q)].getLength(),dt=(R.mode==="eye"?2.2:(v.map,5.5))/Math.max(1.5,rt)*(Math.abs(R.walkTo-R.walk)>1.01?3:1),ft=Math.min(et*dt,Math.abs(R.walkTo-R.walk))*Math.sign(R.walkTo-R.walk);R.walk=Math.abs(R.walkTo-R.walk)<.001?R.walkTo:R.walk+ft,R.dirty=!0,n.shadowMap.needsUpdate=!0}if(R.moved&&(Q=O(),R.dirty=!0,R.moved=!1),!R.dirty)return!1;R.dirty=!1;let C=R.mode==="stops"||R.mode==="eye";if(A.visible=R.mode==="stops",U.visible=C,C&&F(Math.max(0,Math.ceil(R.walkTo))),A.visible){let[q,rt]=Mt(R.walk,K);A.position.copy(K)}return P(et),n.render(s,r),t(Q),R.shiftTo!==d&&(R.dirty=!0),!0}let gt=et=>Ze(et);function At(et,C,q){f=et,m=C,n.setPixelRatio(q),n.setSize(et,C,!1),r.aspect=et/C,R.dirty=!0}let Et=new J;function ht(et,C,q,rt,dt){return Et.set(et,C,q).project(r),Et.z>1?null:[(Et.x+1)/2*rt,(1-Et.y)/2*dt]}return{S:R,build:Jt,settle:()=>{Kt=1,d=R.shiftTo},step:St,resize:At,project:ht,cutTo:zt,warm:()=>n.compile(s,r),get plan(){return v},get legs(){return G},groundAt:Ct,renderer:n,camera:r}}/*! Distributed cancer care network, hcitexpert.com. After Nyxera0x/blueprint (https://github.com/Nyxera0x/blueprint),
 * Copyright (c) 2026 Nyxera0x, Copyright (c) 2026 whaleyxbt, MIT licence: /assets/cancer-network/LICENSE-blueprint.txt
 * 3D drawing by three.js (https://threejs.org), Copyright 2010-2026 three.js authors, MIT licence. */var nn=document.getElementById("cancer-network"),ge=(i,t=nn)=>t.querySelector(i),li=(i,t=nn)=>[...t.querySelectorAll(i)],Ka=matchMedia("(prefers-reduced-motion: reduce)").matches,tu=i=>i.toLocaleString("en-IN"),K0=["network","l1","l2","l3","l4"],eu=()=>{let i=location.hash.slice(1).toLowerCase();return K0.includes(i)?i:null};function Q0(){let i=ge("canvas"),t=ge(".bc-stage"),e=ge(".bc-range"),n=ge(".bc-play"),s=ge(".bc-pins"),r=ge(".bc-card"),a=ge(".bc-roof"),o=ge(".bc-plan"),l=ge(".bc-visit"),h=ge(".dn-skip"),c=Math.min(innerWidth,innerHeight)<700,p=1,f=1,m;try{m=jh(i,{onFrame:nt,small:c})}catch{nn.classList.add("is-flat");return}let u=m.S,y=null,g=[],d={},v=0,L=!1,w=0,E=[],T={},_=new Set;nn.classList.add("is-live");let A=ge(".bc-now"),U=ge(".bc-count"),D=X=>E[X].querySelector("h3").textContent,G=X=>E[X].dataset.name,V=()=>y==="network";function R(X){y=X;let $=m.build(y);d={},v=$.parts.length;for(let W of $.parts)d[W.st]=(d[W.st]||0)+1;ge(".bc-rows").innerHTML=$.stages.map(W=>`<li data-id="${W.id}"><i style="background:${W.tint}"></i><span>${W.name}</span><b></b></li>`).join(""),T=Object.fromEntries(li(".bc-rows li").map(W=>[W.dataset.id,W]));let xt={};for(let W of $.parts)xt[W.st]=Math.min(xt[W.st]??99,W.t0);ge(".bc-ticks").innerHTML=$.stages.map(W=>`<i style="background:${W.tint};left:${xt[W.id]/ye.end*100}%"></i>`).join(""),li(".dn-tabs button").forEach(W=>W.setAttribute("aria-pressed",String(W.value===y))),nn.dataset.plan=y,l.textContent=V()?"Follow one patient's way":"Start a patient's visit",a.hidden=V(),o.textContent=V()?"See the map":"See the drawing",i.setAttribute("aria-label",`3D model of ${V()?"the network":"the "+Xs[y].name.toLowerCase()}. Drag to turn it, or use the arrow keys, plus and minus.`);for(let W of document.querySelectorAll(".dn-stops"))W.hidden=W.dataset.plan!==y;E=[...document.querySelectorAll(`.dn-stops[data-plan="${y}"] li`)];let vt=document.getElementById("dn-rooms");vt&&(vt.closest(".dn-roomlist").hidden=V(),V()||(vt.innerHTML=$.rooms.filter(W=>!/orridor|Passage/.test(W.name)).map(W=>`<tr><td>${W.name}</td><td>${W.w.toFixed(1)}</td><td>${W.d.toFixed(1)}</td><td>${(W.w*W.d).toFixed(1)}</td></tr>`).join(""),document.getElementById("dn-open-name").textContent=Xs[y].name.toLowerCase())),s.innerHTML=V()?$.sites.map(W=>`<button type="button" data-open="${W.id}" class="${W.first?"is-named":""}" style="--c:${W.c}" aria-label="Open the ${W.name.toLowerCase()}, level ${W.no[1]}"${W.first?"":' tabindex="-1"'}><b>${W.no}</b>${W.first?`<span>${W.name}</span>`:""}</button>`).join(""):$.stops.map((W,ct)=>`<button type="button" data-i="${ct}"><b>${ct+1}</b><span>${G(ct)}</span></button>`).join(""),g=li("button",s)}function Y(X,{quick:$=!1,keep:xt=!1}={}){if(L&&Jt(),X!==y&&R(X),Nt(),u.mode="build",u.roofTo=u.cutTo=null,Ka||$||_.has(X)?I():(u.t=0,u.roof=u.cut=0,u.playing=!0),u.moved=!0,_.add(X),m.settle(),!xt)try{history.replaceState(null,"",X==="network"?location.pathname+location.search:"#"+X)}catch{}}function nt({landed:X,per:$}){let xt=m.plan;U.textContent=`${tu(X)} of ${tu(v)} parts`;let vt=null;for(let Bt of xt.stages){let Tt=$[Bt.id]||0,B=T[Bt.id];B.querySelector("b").textContent=`${Tt}`,B.classList.toggle("is-done",Tt>=d[Bt.id]),!vt&&Tt<d[Bt.id]&&(vt=Bt)}let W=u.t<ye.hold?V()?"The map":"The drawing":vt?vt.name:u.t<ye.wave?"Every part is in place":u.t<ye.lift?"Clay turns to colour":V()?"Choose a centre":"Ready to visit";A.textContent=W,e.value=u.t,e.setAttribute("aria-valuetext",`${W}, ${U.textContent}`),e.style.setProperty("--p",u.t/ye.end*100+"%");let ct=u.t>=ye.end;nn.classList.toggle("is-done",ct),h.hidden=ct,n.dataset.state=u.playing?"pause":ct?"again":"play",n.querySelector("span").textContent=u.playing?"Pause":ct?"Build it again":u.t>.01?"Play":"Build it";let Ot=u.roofTo===null?u.roof>.5:u.roofTo>.5,Mt=(xt.storeys||1)>1;a.textContent=Ot?Mt?"Put the upper floors on":"Put the roof on":Mt?"Lift the upper floors":"Take the roof off",a.disabled=L||u.t<20.8,u.shiftTo=p<760?0:L?180:ct?0:118;let It=u.t>=ye.end-.2&&u.mode==="build"&&(V()||u.cut>.8);if(s.hidden=!It,It){let Bt=g.map((Tt,B)=>{let Gt;if(V()){let Pt=xt.sites[B];Gt=m.project(Pt.x,.7,Pt.z+Pt.d/2,p,f)}else{let Pt=xt.stops[B];Gt=B===0?m.project(Pt.at[0],.8,xt.D+2.6,p,f):m.project(Pt.pin[0],.3+.9,Pt.pin[1],p,f)}return Tt.w||(Tt.w=Tt.offsetWidth+6,Tt.h=Tt.offsetHeight+5),Gt&&[...Gt,Tt.w,Tt.h]});for(let Tt=0;Tt<16;Tt++)for(let B=0;B<Bt.length;B++)for(let Gt=B+1;Gt<Bt.length;Gt++){let Pt=Bt[B],Ft=Bt[Gt];if(!Pt||!Ft)continue;let yt=Ft[0]-Pt[0],Kt=Ft[1]-Pt[1],zt=(Pt[2]+Ft[2])/2-Math.abs(yt),qt=(Pt[3]+Ft[3])/2-Math.abs(Kt);if(zt<=0||qt<=0)continue;let P=zt<qt?0:1,M=(P?qt:zt)/2*((P?Kt:yt)<0?-1:1);Pt[P]-=M,Ft[P]+=M}Bt.forEach((Tt,B)=>{if(!Tt)return;let Gt=Math.max(Tt[2]/2,Math.min(p-Tt[2]/2,Tt[0])),Pt=Math.max(Tt[3]/2,Math.min(f-Tt[3]/2,Tt[1]));g[B].style.transform=`translate(${Gt.toFixed(1)}px, ${Pt.toFixed(1)}px) translate(-50%, -50%)`})}}let ot=0,K=!0,at=0,it=X=>{at=0;let $=Math.min(.05,(X-ot)/1e3||.016);ot=X,m.step(u.playing?$*1.25:$),K&&!document.hidden&&(at=requestAnimationFrame(it))},pt=()=>{at||(ot=performance.now(),at=requestAnimationFrame(it))},Ct=()=>{let X=t.getBoundingClientRect();p=X.width,f=X.height;for(let $ of g)$.w=0;m.resize(p,f,Math.min(devicePixelRatio||1,2))},Nt=()=>{u.dAz=u.dEl=0,u.zoom=1},Jt=()=>{!L&&u.mode==="build"||(L=!1,m.cutTo(1.2),u.mode="build",Nt(),u.cutTo=u.t>=ye.end?1:0,u.roofTo=u.t>=ye.end?1:0,r.hidden=!0,nn.classList.remove("is-visit"),l.hidden=!1)};function I(){u.t=ye.end,u.playing=!1,u.roof=u.cut=1,u.roofTo=u.cutTo=null,u.moved=!0}n.onclick=()=>{if(u.playing){u.playing=!1,u.dirty=!0;return}Jt(),u.t>=ye.end&&(u.t=0,u.roof=u.cut=0,Nt()),u.roofTo=u.cutTo=null,u.playing=!0,u.moved=!0},h.onclick=()=>{Jt(),m.cutTo(.9),I(),n.focus({preventScroll:!0})},e.max=ye.end,e.oninput=()=>{L&&Jt(),u.mode="build",u.playing=!1,u.t=+e.value,u.roofTo=u.cutTo=null;let X=$=>Math.max(0,Math.min(1,$));u.roof=X((u.t-ye.lift)/1.3),u.cut=X((u.t-ye.lift-.8)/1.3),u.moved=!0},a.onclick=()=>{let X=u.roofTo===null?u.roof>.5:u.roofTo>.5;u.playing=!1,u.t<ye.end&&(u.t=Math.max(u.t,ye.end)),u.roofTo=X?0:1,u.cutTo=X?0:1,u.moved=!0},o.onclick=()=>{Jt(),m.cutTo(.9),u.playing=!1,u.t=0,u.roof=u.cut=0,u.roofTo=u.cutTo=null,Nt(),u.moved=!0},li(".dn-tabs button").forEach(X=>X.onclick=()=>Y(X.value));function O(X){L||(L=!0,u.t<ye.end&&I(),Nt(),m.cutTo(1.4),u.mode="stops",u.walk=u.walkTo=X,u.roofTo=1,u.cutTo=1,r.hidden=!1,nn.classList.add("is-visit"),l.hidden=!0,b("stops")),F(X)}function F(X){w=Math.max(0,Math.min(E.length-1,X)),(Math.abs(u.walkTo-u.walk)>1.5||Math.abs(w-u.walk)>2.01)&&(m.cutTo(1.1),u.walk=w),u.walkTo=w,u.yaw=u.pitch=0,u.dAz=u.dEl=0,u.dirty=!0;let $=E[w],xt=m.plan.stops[w].open;ge(".bc-card-no").textContent=`${V()?"Step":"Stop"} ${w+1} of ${E.length}`,ge(".bc-card-title").textContent=D(w),ge(".bc-card-text").innerHTML=$.querySelector(".bc-stop-text").innerHTML,ge(".bc-card-body").scrollTop=0,ge(".bc-prev").disabled=w===0,ge(".bc-next").textContent=w===E.length-1?"Finish":"Next",ge(".bc-view").hidden=V();let vt=ge(".dn-open");vt.hidden=!V(),V()&&(vt.textContent=`Look inside the ${Xs[xt].name.toLowerCase()}`,vt.onclick=()=>Y(xt))}function b(X){u.mode!==X&&m.cutTo(1.3),u.mode=X,u.cutTo=X==="eye"?0:1,u.roofTo=1,u.yaw=u.pitch=0,Nt(),li(".bc-view button").forEach($=>$.setAttribute("aria-pressed",String($.value===X))),ge(".bc-eye").hidden=X!=="eye",u.moved=!0}l.onclick=()=>O(0),ge(".bc-close").onclick=Jt,ge(".bc-prev").onclick=()=>F(w-1),ge(".bc-next").onclick=()=>w===E.length-1?Jt():F(w+1),li(".bc-view button").forEach(X=>X.onclick=()=>b(X.value)),li(".bc-eye button").forEach(X=>X.onclick=()=>{u.eye=+X.value,u.dirty=!0,li(".bc-eye button").forEach($=>$.setAttribute("aria-pressed",String($===X)))}),s.onclick=X=>{let $=X.target.closest("button");$&&($.dataset.open?Y($.dataset.open):O(+$.dataset.i))};let N=()=>nn.scrollIntoView({behavior:Ka?"auto":"smooth",block:"start"});document.querySelectorAll("[data-go]").forEach(X=>X.onclick=()=>{N(),O(+X.dataset.go)}),document.querySelectorAll("[data-level]").forEach(X=>X.onclick=()=>{N(),Y(X.dataset.level)});let k=new Map,z=0,Z=X=>{u.zoom=Math.max(.25,Math.min(1.5,u.zoom*X)),u.dirty=!0};i.addEventListener("pointerdown",X=>{k.set(X.pointerId,[X.clientX,X.clientY]),i.setPointerCapture(X.pointerId),z=0}),i.addEventListener("pointermove",X=>{let $=k.get(X.pointerId);if(!$)return;let xt=X.clientX-$[0],vt=X.clientY-$[1];if($[0]=X.clientX,$[1]=X.clientY,k.size>1){let[W,ct]=[...k.values()],Ot=Math.hypot(W[0]-ct[0],W[1]-ct[1]);z&&Z(z/Ot),z=Ot;return}u.mode==="eye"?(u.yaw+=xt*.0042,u.pitch=Math.max(-.9,Math.min(.9,u.pitch+vt*.0035))):(u.dAz-=xt*.28,u.dEl=Math.max(-60,Math.min(60,u.dEl+vt*.2))),u.dirty=!0});for(let X of["pointerup","pointercancel"])i.addEventListener(X,$=>{k.delete($.pointerId),z=0});i.addEventListener("keydown",X=>{let $={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[X.key];$?(X.preventDefault(),u.mode==="eye"?(u.yaw-=$[0]*.14,u.pitch+=$[1]*.08):(u.dAz+=$[0]*8,u.dEl+=$[1]*5),u.dirty=!0):X.key==="+"||X.key==="="?Z(.88):X.key==="-"&&Z(1.14)}),ge(".bc-in").onclick=()=>Z(.82),ge(".bc-out").onclick=()=>Z(1.22),i.addEventListener("webglcontextlost",X=>{X.preventDefault(),nn.classList.remove("is-live"),nn.classList.add("is-flat")});let lt=eu()||"network";R(lt),new ResizeObserver(Ct).observe(t),Ct(),new IntersectionObserver(([X])=>{K=X.isIntersecting,K&&pt()}).observe(t),document.addEventListener("visibilitychange",pt),addEventListener("hashchange",()=>{let X=eu();X&&X!==y&&(Y(X),N())}),Ka?I():setTimeout(()=>{u.t===0&&!L&&!u.playing&&(u.playing=!0)},700),_.add(lt),document.fonts?.ready.then(()=>{if(u.t<.4||Ka){let X=u.t;R(y),u.t=X,u.moved=!0}}),m.step(.016),pt(),nn.dataset.ready="1"}nn&&Q0();
