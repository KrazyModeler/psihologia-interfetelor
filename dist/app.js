(()=>{var pu="170",ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hf=0,fd=1,kf=2;var Ao=1,Bf=2,ni=3,Bn=0,Xt=1,jt=2,Ai=0,Ps=1,ai=2,md=3,gd=4,Gf=5,Xi=100,Vf=101,Wf=102,Xf=103,$f=104,qf=200,Yf=201,Zf=202,jf=203,qc=204,Yc=205,Jf=206,Kf=207,Qf=208,em=209,tm=210,nm=211,im=212,sm=213,am=214,Zc=0,jc=1,Jc=2,Ns=3,Kc=4,Qc=5,el=6,tl=7,Ch=0,rm=1,om=2,Ri=0,cm=1,lm=2,um=3,dm=4,hm=5,pm=6,fu=7;var Ph=300,zs=301,Os=302,nl=303,il=304,Ro=306,un=1e3,qi=1001,sl=1002,ln=1003,fm=1004;var hr=1005;var Hn=1006,hc=1007;var Yi=1008;var ri=1009,Lh=1010,Ih=1011,Aa=1012,mu=1013,Zi=1014,kn=1015,Za=1016,gu=1017,vu=1018,Fs=1020,Dh=35902,Uh=1021,Nh=1022,Dn=1023,zh=1024,Oh=1025,Ls=1026,Hs=1027,Co=1028,xu=1029,Fh=1030,yu=1031;var _u=1033,Xr=33776,$r=33777,qr=33778,Yr=33779,al=35840,rl=35841,ol=35842,cl=35843,ll=36196,ul=37492,dl=37496,hl=37808,pl=37809,fl=37810,ml=37811,gl=37812,vl=37813,xl=37814,yl=37815,_l=37816,bl=37817,Ml=37818,El=37819,Sl=37820,wl=37821,Zr=36492,Tl=36494,Al=36495,Hh=36283,Rl=36284,Cl=36285,Pl=36286;var jr=2300,Ll=2301,pc=2302,vd=2400,xd=2401,yd=2402;var mm=3200,gm=3201;var bu=0,vm=1,wi="",gt="srgb",Js="srgb-linear",Po="linear",mt="srgb";var hs=7680;var _d=519,xm=512,ym=513,_m=514,kh=515,bm=516,Mm=517,Em=518,Sm=519,bd=35044;var Md="300 es",ii=2e3,Jr=2001,oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,Is=Math.PI/180,ks=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function Mu(n,e){return(n%e+e)%e}function wm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Tm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ea(n,e,t){return(1-t)*n+t*e}function Am(n,e,t,i){return Ea(n,e,1-Math.exp(-t*i))}function Rm(n,e=1){return e-Math.abs(Mu(n,e*2)-e)}function Cm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Im(n,e){return n+Math.random()*(e-n)}function Dm(n){return n*(.5-Math.random())}function Um(n){n!==void 0&&(Ed=n);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(n){return n*Is}function zm(n){return n*ks}function Om(n){return(n&n-1)===0&&n!==0}function Fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function km(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+i)/2),h=r((e+i)/2),d=a((e-i)/2),p=r((e-i)/2),m=a((i-e)/2),f=r((i-e)/2);switch(s){case"XYX":n.set(o*h,c*d,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*f,c*m,o*l);break;case"YXY":n.set(c*m,o*h,c*f,o*l);break;case"ZYZ":n.set(c*f,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function As(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bh={DEG2RAD:Is,RAD2DEG:ks,generateUUID:is,clamp:Ot,euclideanModulo:Mu,mapLinear:wm,inverseLerp:Tm,lerp:Ea,damp:Am,pingpong:Rm,smoothstep:Cm,smootherstep:Pm,randInt:Lm,randFloat:Im,randFloatSpread:Dm,seededRandom:Um,degToRad:Nm,radToDeg:zm,isPowerOfTwo:Om,ceilPowerOfTwo:Fm,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:km,normalize:sn,denormalize:As},ce=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,s,a,r,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l)}set(e,t,i,s,a,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],p=i[2],m=i[5],f=i[8],v=s[0],g=s[3],u=s[6],y=s[1],_=s[4],x=s[7],R=s[2],E=s[5],w=s[8];return a[0]=r*v+o*y+c*R,a[3]=r*g+o*_+c*E,a[6]=r*u+o*x+c*w,a[1]=l*v+h*y+d*R,a[4]=l*g+h*_+d*E,a[7]=l*u+h*x+d*w,a[2]=p*v+m*y+f*R,a[5]=p*g+m*_+f*E,a[8]=p*u+m*x+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-i*a*h+i*o*c+s*a*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,p=o*c-h*a,m=l*a-r*c,f=t*d+i*p+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*r)*v,e[3]=p*v,e[4]=(h*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=m*v,e[7]=(i*c-l*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fc.makeScale(e,t)),this}rotate(e){return this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new Ze;function Gh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bm(){let n=Kr("canvas");return n.style.display="block",n}var Sd={};function ba(n){n in Sd||(Sd[n]=!0,console.warn(n))}function Gm(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Vm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rt={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(n.r=si(n.r),n.g=si(n.g),n.b=si(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wi?Po:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wd=[.64,.33,.3,.6,.15,.06],Td=[.2126,.7152,.0722],Ad=[.3127,.329],Rd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[Js]:{primaries:wd,whitePoint:Ad,transfer:Po,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:Td,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:wd,whitePoint:Ad,transfer:mt,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:Td,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});var ps,Il=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=Kr("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=si(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(si(t[i]/255)*255):t[i]=si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(mc(s[r].image)):a.push(mc(s[r]))}else a=mc(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $m=0,dn=class n extends oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,a=Hn,r=Yi,o=Dn,c=ri,l=n.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=is(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Ph;dn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],m=c[5],f=c[9],v=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(f+g)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(m+1)/2,R=(u+1)/2,E=(h+p)/4,w=(d+v)/4,S=(f+g)/4;return _>x&&_>R?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=E/i,a=w/i):x>R?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=E/s,a=S/s):R<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),i=w/a,s=S/a),this.set(i,s,a,t),this}let y=Math.sqrt((g-f)*(g-f)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(d-v)/y,this.z=(p-h)/y,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends oi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Dl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},eo=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],p=a[r+0],m=a[r+1],f=a[r+2],v=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=f,e[t+3]=v;return}if(d!==v||c!==p||l!==m||h!==f){let g=1-o,u=c*p+l*m+h*f+d*v,y=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let R=Math.sqrt(_),E=Math.atan2(R,u*y);g=Math.sin(g*E)/R,o=Math.sin(o*E)/R}let x=o*y;if(c=c*g+p*x,l=l*g+m*x,h=h*g+f*x,d=d*g+v*x,g===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=a[r],p=a[r+1],m=a[r+2],f=a[r+3];return e[t]=o*f+h*d+c*m-l*p,e[t+1]=c*f+h*p+l*d-o*m,e[t+2]=l*f+h*m+o*p-c*d,e[t+3]=h*f-o*d-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(a/2),p=c(i/2),m=c(s/2),f=c(a/2);switch(r){case"XYZ":this._x=p*h*d+l*m*f,this._y=l*m*d-p*h*f,this._z=l*h*f+p*m*d,this._w=l*h*d-p*m*f;break;case"YXZ":this._x=p*h*d+l*m*f,this._y=l*m*d-p*h*f,this._z=l*h*f-p*m*d,this._w=l*h*d+p*m*f;break;case"ZXY":this._x=p*h*d-l*m*f,this._y=l*m*d+p*h*f,this._z=l*h*f+p*m*d,this._w=l*h*d-p*m*f;break;case"ZYX":this._x=p*h*d-l*m*f,this._y=l*m*d+p*h*f,this._z=l*h*f-p*m*d,this._w=l*h*d+p*m*f;break;case"YZX":this._x=p*h*d+l*m*f,this._y=l*m*d+p*h*f,this._z=l*h*f-p*m*d,this._w=l*h*d-p*m*f;break;case"XZY":this._x=p*h*d-l*m*f,this._y=l*m*d-p*h*f,this._z=l*h*f+p*m*d,this._w=l*h*d+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=i+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(a-l)*m,this._z=(r-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(a-l)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(r-s)/m,this._x=(a+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-s*o,this._w=r*h-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*r+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=r*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*i),h=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new I,Pd=new Kt,li=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Cn):Cn.fromBufferAttribute(a,r),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),fr.subVectors(this.max,pa),fs.subVectors(e.a,pa),ms.subVectors(e.b,pa),gs.subVectors(e.c,pa),yi.subVectors(ms,fs),_i.subVectors(gs,ms),Fi.subVectors(fs,gs);let t=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!vc(t,fs,ms,gs,fr)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,fs,ms,gs,fr))?!1:(mr.crossVectors(yi,_i),t=[mr.x,mr.y,mr.z],vc(t,fs,ms,gs,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jn=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,pr=new li,fs=new I,ms=new I,gs=new I,yi=new I,_i=new I,Fi=new I,pa=new I,fr=new I,mr=new I,Hi=new I;function vc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Hi.fromArray(n,a);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=e.dot(Hi),l=t.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qm=new li,fa=new I,xc=new I,ui=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(xc)),this.expandByPoint(fa.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new I,yc=new I,gr=new I,bi=new I,_c=new I,vr=new I,bc=new I,ji=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yc.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(yc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(gr),o=bi.dot(this.direction),c=-bi.dot(gr),l=bi.lengthSq(),h=Math.abs(1-r*r),d,p,m,f;if(h>0)if(d=r*c-o,p=r*o-c,f=a*h,d>=0)if(p>=-f)if(p<=f){let v=1/h;d*=v,p*=v,m=d*(d+r*p+2*o)+p*(r*d+p+2*c)+l}else p=a,d=Math.max(0,-(r*p+o)),m=-d*d+p*(p+2*c)+l;else p=-a,d=Math.max(0,-(r*p+o)),m=-d*d+p*(p+2*c)+l;else p<=-f?(d=Math.max(0,-(-r*a+o)),p=d>0?-a:Math.min(Math.max(-a,-c),a),m=-d*d+p*(p+2*c)+l):p<=f?(d=0,p=Math.min(Math.max(-a,-c),a),m=p*(p+2*c)+l):(d=Math.max(0,-(r*a+o)),p=d>0?a:Math.min(Math.max(-a,-c),a),m=-d*d+p*(p+2*c)+l);else p=r>0?-a:a,d=Math.max(0,-(r*p+o)),m=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yc).addScaledVector(gr,p),m}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,r=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,r=(e.min.y-p.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,i,s,a){_c.subVectors(t,e),vr.subVectors(i,e),bc.crossVectors(_c,vr);let r=this.direction.dot(bc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;bi.subVectors(this.origin,e);let c=o*this.direction.dot(vr.crossVectors(bi,vr));if(c<0)return null;let l=o*this.direction.dot(_c.cross(bi));if(l<0||c+l>r)return null;let h=-o*bi.dot(bc);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,a,r,o,c,l,h,d,p,m,f,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l,h,d,p,m,f,v,g)}set(e,t,i,s,a,r,o,c,l,h,d,p,m,f,v,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=m,u[7]=f,u[11]=v,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),a=1/vs.setFromMatrixColumn(e,1).length(),r=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let p=r*h,m=r*d,f=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=m+f*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=f+m*l,t[10]=r*c}else if(e.order==="YXZ"){let p=c*h,m=c*d,f=l*h,v=l*d;t[0]=p+v*o,t[4]=f*o-m,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=m*o-f,t[6]=v+p*o,t[10]=r*c}else if(e.order==="ZXY"){let p=c*h,m=c*d,f=l*h,v=l*d;t[0]=p-v*o,t[4]=-r*d,t[8]=f+m*o,t[1]=m+f*o,t[5]=r*h,t[9]=v-p*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let p=r*h,m=r*d,f=o*h,v=o*d;t[0]=c*h,t[4]=f*l-m,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=m*l-f,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let p=r*c,m=r*l,f=o*c,v=o*l;t[0]=c*h,t[4]=v-p*d,t[8]=f*d+m,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*d+f,t[10]=p-v*d}else if(e.order==="XZY"){let p=r*c,m=r*l,f=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+v,t[5]=r*h,t[9]=m*d-f,t[2]=f*d-m,t[6]=o*h,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ym,e,Zm)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Mi.crossVectors(i,vn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Mi.crossVectors(i,vn)),Mi.normalize(),xr.crossVectors(vn,Mi),s[0]=Mi.x,s[4]=xr.x,s[8]=vn.x,s[1]=Mi.y,s[5]=xr.y,s[9]=vn.y,s[2]=Mi.z,s[6]=xr.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],p=i[9],m=i[13],f=i[2],v=i[6],g=i[10],u=i[14],y=i[3],_=i[7],x=i[11],R=i[15],E=s[0],w=s[4],S=s[8],M=s[12],b=s[1],P=s[5],U=s[9],z=s[13],D=s[2],k=s[6],F=s[10],V=s[14],O=s[3],j=s[7],ne=s[11],ue=s[15];return a[0]=r*E+o*b+c*D+l*O,a[4]=r*w+o*P+c*k+l*j,a[8]=r*S+o*U+c*F+l*ne,a[12]=r*M+o*z+c*V+l*ue,a[1]=h*E+d*b+p*D+m*O,a[5]=h*w+d*P+p*k+m*j,a[9]=h*S+d*U+p*F+m*ne,a[13]=h*M+d*z+p*V+m*ue,a[2]=f*E+v*b+g*D+u*O,a[6]=f*w+v*P+g*k+u*j,a[10]=f*S+v*U+g*F+u*ne,a[14]=f*M+v*z+g*V+u*ue,a[3]=y*E+_*b+x*D+R*O,a[7]=y*w+_*P+x*k+R*j,a[11]=y*S+_*U+x*F+R*ne,a[15]=y*M+_*z+x*V+R*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],m=e[14],f=e[3],v=e[7],g=e[11],u=e[15];return f*(+a*c*d-s*l*d-a*o*p+i*l*p+s*o*m-i*c*m)+v*(+t*c*m-t*l*p+a*r*p-s*r*m+s*l*h-a*c*h)+g*(+t*l*d-t*o*m-a*r*d+i*r*m+a*o*h-i*l*h)+u*(-s*o*h-t*c*d+t*o*p+s*r*d-i*r*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],m=e[11],f=e[12],v=e[13],g=e[14],u=e[15],y=d*g*l-v*p*l+v*c*m-o*g*m-d*c*u+o*p*u,_=f*p*l-h*g*l-f*c*m+r*g*m+h*c*u-r*p*u,x=h*v*l-f*d*l+f*o*m-r*v*m-h*o*u+r*d*u,R=f*d*c-h*v*c-f*o*p+r*v*p+h*o*g-r*d*g,E=t*y+i*_+s*x+a*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=y*w,e[1]=(v*p*a-d*g*a-v*s*m+i*g*m+d*s*u-i*p*u)*w,e[2]=(o*g*a-v*c*a+v*s*l-i*g*l-o*s*u+i*c*u)*w,e[3]=(d*c*a-o*p*a-d*s*l+i*p*l+o*s*m-i*c*m)*w,e[4]=_*w,e[5]=(h*g*a-f*p*a+f*s*m-t*g*m-h*s*u+t*p*u)*w,e[6]=(f*c*a-r*g*a-f*s*l+t*g*l+r*s*u-t*c*u)*w,e[7]=(r*p*a-h*c*a+h*s*l-t*p*l-r*s*m+t*c*m)*w,e[8]=x*w,e[9]=(f*d*a-h*v*a-f*i*m+t*v*m+h*i*u-t*d*u)*w,e[10]=(r*v*a-f*o*a+f*i*l-t*v*l-r*i*u+t*o*u)*w,e[11]=(h*o*a-r*d*a-h*i*l+t*d*l+r*i*m-t*o*m)*w,e[12]=R*w,e[13]=(h*v*s-f*d*s+f*i*p-t*v*p-h*i*g+t*d*g)*w,e[14]=(f*o*s-r*v*s-f*i*c+t*v*c+r*i*g-t*o*g)*w,e[15]=(r*d*s-h*o*s+h*i*c-t*d*c-r*i*p+t*o*p)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,d=o+o,p=a*l,m=a*h,f=a*d,v=r*h,g=r*d,u=o*d,y=c*l,_=c*h,x=c*d,R=i.x,E=i.y,w=i.z;return s[0]=(1-(v+u))*R,s[1]=(m+x)*R,s[2]=(f-_)*R,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(p+u))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(f+_)*w,s[9]=(g-y)*w,s[10]=(1-(p+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,a=vs.set(s[0],s[1],s[2]).length(),r=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let l=1/a,h=1/r,d=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),i.x=a,i.y=r,i.z=o,this}makePerspective(e,t,i,s,a,r,o=ii){let c=this.elements,l=2*a/(t-e),h=2*a/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,f;if(o===ii)m=-(r+a)/(r-a),f=-2*r*a/(r-a);else if(o===Jr)m=-r/(r-a),f=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=ii){let c=this.elements,l=1/(t-e),h=1/(i-s),d=1/(r-a),p=(t+e)*l,m=(i+s)*h,f,v;if(o===ii)f=(r+a)*d,v=-2*d;else if(o===Jr)f=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new I,Pn=new tt,Ym=new I(0,0,0),Zm=new I(1,1,1),Mi=new I,xr=new I,vn=new I,Ld=new tt,Id=new Kt,yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,Dd=new I,xs=new Kt,Qn=new tt,yr=new I,ma=new I,Jm=new I,Km=new Kt,Ud=new I(1,0,0),Nd=new I(0,1,0),zd=new I(0,0,1),Od={type:"added"},Qm={type:"removed"},ys={type:"childadded",child:null},Mc={type:"childremoved",child:null},Pt=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new yn,i=new Kt,s=new I(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ze}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yr.copy(e):yr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ma,yr,this.up):Qn.lookAt(yr,ma,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Qn),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),p=r(e.skeletons),m=r(e.animations),f=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=s,i;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new I(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new I,ei=new I,Ec=new I,ti=new I,_s=new I,bs=new I,Fd=new I,Sc=new I,wc=new I,Tc=new I,Ac=new vt,Rc=new vt,Cc=new vt,Ti=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ln.subVectors(e,t),s.cross(Ln);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Ln.subVectors(s,t),ei.subVectors(i,t),Ec.subVectors(e,t);let r=Ln.dot(Ln),o=Ln.dot(ei),c=Ln.dot(Ec),l=ei.dot(ei),h=ei.dot(Ec),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;let p=1/d,m=(l*c-o*h)*p,f=(r*h-o*c)*p;return a.set(1-m-f,f,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,s,a,r,o,c){return this.getBarycoord(e,t,i,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ti.x),c.addScaledVector(r,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,i,s,a,r){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ac,a.x),r.addScaledVector(Rc,a.y),r.addScaledVector(Cc,a.z),r}static isFrontFacing(e,t,i,s){return Ln.subVectors(i,t),ei.subVectors(e,t),Ln.cross(ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;_s.subVectors(s,i),bs.subVectors(a,i),Sc.subVectors(e,i);let c=_s.dot(Sc),l=bs.dot(Sc);if(c<=0&&l<=0)return t.copy(i);wc.subVectors(e,s);let h=_s.dot(wc),d=bs.dot(wc);if(h>=0&&d<=h)return t.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(i).addScaledVector(_s,r);Tc.subVectors(e,a);let m=_s.dot(Tc),f=bs.dot(Tc);if(f>=0&&m<=f)return t.copy(a);let v=m*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(bs,o);let g=h*f-m*d;if(g<=0&&d-h>=0&&m-f>=0)return Fd.subVectors(a,s),o=(d-h)/(d-h+(m-f)),t.copy(s).addScaledVector(Fd,o);let u=1/(g+v+p);return r=v*u,o=p*u,t.copy(i).addScaledVector(_s,r).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Pc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Mu(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Pc(r,a,e+1/3),this.g=Pc(r,a,e),this.b=Pc(r,a,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let i=Vh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return rt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Ot(Zt.r*255,0,255))*65536+Math.round(Ot(Zt.g*255,0,255))*256+Math.round(Ot(Zt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,a=Zt.b,r=Math.max(i,s,a),o=Math.min(i,s,a),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-i)/d+2;break;case a:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=gt){rt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(_r);let i=Ea(Ei.h,_r.h,t),s=Ea(Ei.s,_r.s,t),a=Ea(Ei.l,_r.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new We;We.NAMES=Vh;var e0=0,Un=class extends oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=is(),this.name="",this.blending=Ps,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==Yc&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_d&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let c=a[o];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qe=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new I,br=new ce,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bd,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=As(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=As(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=As(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=As(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=As(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array),a=sn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bd&&(e.usage=this.usage),e}};var no=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var io=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},t0=0,Sn=new tt,Lc=new Pt,Ms=new I,xn=new li,ga=new li,Vt=new I,bt=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $e(i,3))}else{for(let i=0,s=t.count;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];xn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(xn.min,ga.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,ga.max),xn.expandByPoint(Vt)):(xn.expandByPoint(ga.min),xn.expandByPoint(ga.max))}xn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Vt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(Ms.fromBufferAttribute(e,l),Vt.add(Ms)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<i.count;S++)o[S]=new I,c[S]=new I;let l=new I,h=new I,d=new I,p=new ce,m=new ce,f=new ce,v=new I,g=new I;function u(S,M,b){l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),p.fromBufferAttribute(a,S),m.fromBufferAttribute(a,M),f.fromBufferAttribute(a,b),h.sub(l),d.sub(l),m.sub(p),f.sub(p);let P=1/(m.x*f.y-f.x*m.y);isFinite(P)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(P),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-f.x).multiplyScalar(P),o[S].add(v),o[M].add(v),o[b].add(v),c[S].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let S=0,M=y.length;S<M;++S){let b=y[S],P=b.start,U=b.count;for(let z=P,D=P+U;z<D;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new I,x=new I,R=new I,E=new I;function w(S){R.fromBufferAttribute(s,S),E.copy(R);let M=o[S];_.copy(M),_.sub(R.multiplyScalar(R.dot(M))).normalize(),x.crossVectors(E,M);let P=x.dot(c[S])<0?-1:1;r.setXYZW(S,_.x,_.y,_.z,P)}for(let S=0,M=y.length;S<M;++S){let b=y[S],P=b.start,U=b.count;for(let z=P,D=P+U;z<D;z+=3)w(e.getX(z+0)),w(e.getX(z+1)),w(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new I,a=new I,r=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let p=0,m=e.count;p<m;p+=3){let f=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),m=0,f=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*h;for(let u=0;u<h;u++)p[f++]=l[m++]}return new Jt(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let p=l[h],m=e(p,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let m=l[d];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new tt,ki=new ji,Mr=new ui,kd=new I,Er=new I,Sr=new I,wr=new I,Ic=new I,Tr=new I,Bd=new I,Ar=new I,Q=class extends Pt{constructor(e=new bt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Tr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(Ic.fromBufferAttribute(d,e),r?Tr.addScaledVector(Ic,h):Tr.addScaledVector(Ic.sub(t),h))}t.add(Tr)}return t}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mr.copy(i.boundingSphere),Mr.applyMatrix4(a),ki.copy(e.ray).recast(e.near),!(Mr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Mr,kd)===null||ki.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Hd.copy(a).invert(),ki.copy(e.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,p=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,v=p.length;f<v;f++){let g=p[f],u=r[g.materialIndex],y=Math.max(g.start,m.start),_=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,R=_;x<R;x+=3){let E=o.getX(x),w=o.getX(x+1),S=o.getX(x+2);s=Rr(this,u,e,i,l,h,d,E,w,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=f,u=v;g<u;g+=3){let y=o.getX(g),_=o.getX(g+1),x=o.getX(g+2);s=Rr(this,r,e,i,l,h,d,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let f=0,v=p.length;f<v;f++){let g=p[f],u=r[g.materialIndex],y=Math.max(g.start,m.start),_=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let x=y,R=_;x<R;x+=3){let E=x,w=x+1,S=x+2;s=Rr(this,u,e,i,l,h,d,E,w,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=f,u=v;g<u;g+=3){let y=g,_=g+1,x=g+2;s=Rr(this,r,e,i,l,h,d,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function n0(n,e,t,i,s,a,r,o){let c;if(e.side===Xt?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,e.side===Bn,o),c===null)return null;Ar.copy(o),Ar.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ar);return l<t.near||l>t.far?null:{distance:l,point:Ar.clone(),object:n}}function Rr(n,e,t,i,s,a,r,o,c,l){n.getVertexPosition(o,Er),n.getVertexPosition(c,Sr),n.getVertexPosition(l,wr);let h=n0(n,e,t,i,Er,Sr,wr,Bd);if(h){let d=new I;Ti.getBarycoord(Bd,Er,Sr,wr,d),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,d,new ce)),a&&(h.uv1=Ti.getInterpolatedAttribute(a,o,c,l,d,new ce)),r&&(h.normal=Ti.getInterpolatedAttribute(r,o,c,l,d,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new I,materialIndex:0};Ti.getNormal(Er,Sr,wr,p.normal),h.face=p,h.barycoord=d}return h}var Oe=class n extends bt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],l=[],h=[],d=[],p=0,m=0;f("z","y","x",-1,-1,i,t,e,r,a,0),f("z","y","x",1,-1,i,t,-e,r,a,1),f("x","z","y",1,1,e,i,t,s,r,2),f("x","z","y",1,-1,e,i,-t,s,r,3),f("x","y","z",1,-1,e,t,i,s,a,4),f("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function f(v,g,u,y,_,x,R,E,w,S,M){let b=x/w,P=R/S,U=x/2,z=R/2,D=E/2,k=w+1,F=S+1,V=0,O=0,j=new I;for(let ne=0;ne<F;ne++){let ue=ne*P-z;for(let ye=0;ye<k;ye++){let Se=ye*b-U;j[v]=Se*y,j[g]=ue*_,j[u]=D,l.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[u]=E>0?1:-1,h.push(j.x,j.y,j.z),d.push(ye/w),d.push(1-ne/S),V+=1}}for(let ne=0;ne<S;ne++)for(let ue=0;ue<w;ue++){let ye=p+ue+k*ne,Se=p+ue+k*(ne+1),X=p+(ue+1)+k*(ne+1),de=p+(ue+1)+k*ne;c.push(ye,Se,de),c.push(Se,X,de),O+=6}o.addGroup(m,O,M),m+=O,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function i0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var s0={clone:Bs,merge:an},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},so=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new I,Gd=new ce,Vd=new ce,Wt=class extends so{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Is*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,Ss=1,Nl=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Es,Ss,e,t);s.layers=this.layers,this.add(s);let a=new Wt(Es,Ss,e,t);a.layers=this.layers,this.add(a);let r=new Wt(Es,Ss,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Es,Ss,e,t);o.layers=this.layers,this.add(o);let c=new Wt(Es,Ss,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Es,Ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,p,m),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ao=class extends dn{constructor(e,t,i,s,a,r,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:zs,super(e,t,i,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zl=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),a=new _n({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Ai});a.uniforms.tEquirect.value=t;let r=new Q(s,a),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Hn),new Nl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Dc=new I,o0=new I,c0=new Ze,In=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Dc.subVectors(i,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Dc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||c0.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new ui,Cr=new I,Ra=class{constructor(e=new In,t=new In,i=new In,s=new In,a=new In,r=new In){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii){let i=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],p=s[7],m=s[8],f=s[9],v=s[10],g=s[11],u=s[12],y=s[13],_=s[14],x=s[15];if(i[0].setComponents(c-a,p-l,g-m,x-u).normalize(),i[1].setComponents(c+a,p+l,g+m,x+u).normalize(),i[2].setComponents(c+r,p+h,g+f,x+y).normalize(),i[3].setComponents(c-r,p-h,g-f,x-y).normalize(),i[4].setComponents(c-o,p-d,g-v,x-_).normalize(),t===ii)i[5].setComponents(c+o,p+d,g+v,x+_).normalize();else if(t===Jr)i[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xh(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function l0(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((m,f)=>m.start-f.start);let p=0;for(let m=1;m<d.length;m++){let f=d[p],v=d[m];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++p,d[p]=v)}d.length=p+1;for(let m=0,f=d.length;m<f;m++){let v=d[m];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Mt=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,p=t/c,m=[],f=[],v=[],g=[];for(let u=0;u<h;u++){let y=u*p-r;for(let _=0;_<l;_++){let x=_*d-a;f.push(x,-y,0),v.push(0,0,1),g.push(_/o),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<o;y++){let _=y+l*u,x=y+l*(u+1),R=y+1+l*(u+1),E=y+1+l*u;m.push(_,x,E),m.push(x,R,E)}this.setIndex(m),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,D0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,cg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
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
}`,gv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vv=`#define DISTANCE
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
}`,xv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lv=`#define PHONG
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
}`,Iv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dv=`#define STANDARD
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
}`,Uv=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Nv=`#define TOON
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
}`,zv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ov=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:u0,alphahash_pars_fragment:d0,alphamap_fragment:h0,alphamap_pars_fragment:p0,alphatest_fragment:f0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:v0,batching_pars_vertex:x0,batching_vertex:y0,begin_vertex:_0,beginnormal_vertex:b0,bsdfs:M0,iridescence_fragment:E0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:I0,common:D0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:N0,displacementmap_pars_vertex:z0,displacementmap_vertex:O0,emissivemap_fragment:F0,emissivemap_pars_fragment:H0,colorspace_fragment:k0,colorspace_pars_fragment:B0,envmap_fragment:G0,envmap_common_pars_fragment:V0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ng,envmap_vertex:$0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:j0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:ag,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:ug,lights_fragment_end:dg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:vg,map_particle_fragment:xg,map_particle_pars_fragment:yg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:bg,morphinstance_vertex:Mg,morphcolor_vertex:Eg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Ag,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Lg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:zg,opaque_fragment:Og,packing:Fg,premultiplied_alpha_fragment:Hg,project_vertex:kg,dithering_fragment:Bg,dithering_pars_fragment:Gg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:$g,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:jg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:Qg,specularmap_pars_fragment:ev,tonemapping_fragment:tv,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:sv,uv_pars_fragment:av,uv_pars_vertex:rv,uv_vertex:ov,worldpos_vertex:cv,background_vert:lv,background_frag:uv,backgroundCube_vert:dv,backgroundCube_frag:hv,cube_vert:pv,cube_frag:fv,depth_vert:mv,depth_frag:gv,distanceRGBA_vert:vv,distanceRGBA_frag:xv,equirect_vert:yv,equirect_frag:_v,linedashed_vert:bv,linedashed_frag:Mv,meshbasic_vert:Ev,meshbasic_frag:Sv,meshlambert_vert:wv,meshlambert_frag:Tv,meshmatcap_vert:Av,meshmatcap_frag:Rv,meshnormal_vert:Cv,meshnormal_frag:Pv,meshphong_vert:Lv,meshphong_frag:Iv,meshphysical_vert:Dv,meshphysical_frag:Uv,meshtoon_vert:Nv,meshtoon_frag:zv,points_vert:Ov,points_frag:Fv,shadow_vert:Hv,shadow_frag:kv,sprite_vert:Bv,sprite_frag:Gv},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Fn={basic:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:an([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:an([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:an([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:an([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:an([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:an([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:an([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:an([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Fn.physical={uniforms:an([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Pr={r:0,b:0,g:0},Gi=new yn,Vv=new tt;function Wv(n,e,t,i,s,a,r){let o=new We(0),c=a===!0?0:1,l,h,d=null,p=0,m=null;function f(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,x=f(y);x===null?u(o,c):x&&x.isColor&&(u(x,1),_=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let x=f(_);x&&(x.isCubeTexture||x.mapping===Ro)?(h===void 0&&(h=new Q(new Oe(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Bs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(Gi)),h.material.toneMapped=rt.getTransfer(x.colorSpace)!==mt,(d!==x||p!==x.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,p=x.version,m=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Q(new Mt(2,2),new _n({name:"BackgroundMaterial",uniforms:Bs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||p!==x.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,p=x.version,m=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,_){y.getRGB(Pr,Wh(n)),i.buffers.color.setClear(Pr.r,Pr.g,Pr.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(o,c)},render:v,addToRenderList:g}}function Xv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),a=s,r=!1;function o(b,P,U,z,D){let k=!1,F=d(z,U,P);a!==F&&(a=F,l(a.object)),k=m(b,z,U,D),k&&f(b,z,U,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,x(b,P,U,z),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,P,U){let z=U.wireframe===!0,D=i[b.id];D===void 0&&(D={},i[b.id]=D);let k=D[P.id];k===void 0&&(k={},D[P.id]=k);let F=k[z];return F===void 0&&(F=p(c()),k[z]=F),F}function p(b){let P=[],U=[],z=[];for(let D=0;D<t;D++)P[D]=0,U[D]=0,z[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:z,object:b,attributes:{},index:null}}function m(b,P,U,z){let D=a.attributes,k=P.attributes,F=0,V=U.getAttributes();for(let O in V)if(V[O].location>=0){let ne=D[O],ue=k[O];if(ue===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ne===void 0||ne.attribute!==ue||ue&&ne.data!==ue.data)return!0;F++}return a.attributesNum!==F||a.index!==z}function f(b,P,U,z){let D={},k=P.attributes,F=0,V=U.getAttributes();for(let O in V)if(V[O].location>=0){let ne=k[O];ne===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));let ue={};ue.attribute=ne,ne&&ne.data&&(ue.data=ne.data),D[O]=ue,F++}a.attributes=D,a.attributesNum=F,a.index=z}function v(){let b=a.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function g(b){u(b,0)}function u(b,P){let U=a.newAttributes,z=a.enabledAttributes,D=a.attributeDivisors;U[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),D[b]!==P&&(n.vertexAttribDivisor(b,P),D[b]=P)}function y(){let b=a.newAttributes,P=a.enabledAttributes;for(let U=0,z=P.length;U<z;U++)P[U]!==b[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function _(b,P,U,z,D,k,F){F===!0?n.vertexAttribIPointer(b,P,U,D,k):n.vertexAttribPointer(b,P,U,z,D,k)}function x(b,P,U,z){v();let D=z.attributes,k=U.getAttributes(),F=P.defaultAttributeValues;for(let V in k){let O=k[V];if(O.location>=0){let j=D[V];if(j===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let ne=j.normalized,ue=j.itemSize,ye=e.get(j);if(ye===void 0)continue;let Se=ye.buffer,X=ye.type,de=ye.bytesPerElement,Pe=X===n.INT||X===n.UNSIGNED_INT||j.gpuType===mu;if(j.isInterleavedBufferAttribute){let me=j.data,fe=me.stride,ge=j.offset;if(me.isInstancedInterleavedBuffer){for(let Ae=0;Ae<O.locationSize;Ae++)u(O.location+Ae,me.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)g(O.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let Ae=0;Ae<O.locationSize;Ae++)_(O.location+Ae,ue/O.locationSize,X,ne,fe*de,(ge+ue/O.locationSize*Ae)*de,Pe)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<O.locationSize;me++)u(O.location+me,j.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<O.locationSize;me++)g(O.location+me);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let me=0;me<O.locationSize;me++)_(O.location+me,ue/O.locationSize,X,ne,ue*de,ue/O.locationSize*me*de,Pe)}}else if(F!==void 0){let ne=F[V];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(O.location,ne);break;case 3:n.vertexAttrib3fv(O.location,ne);break;case 4:n.vertexAttrib4fv(O.location,ne);break;default:n.vertexAttrib1fv(O.location,ne)}}}}y()}function R(){S();for(let b in i){let P=i[b];for(let U in P){let z=P[U];for(let D in z)h(z[D].object),delete z[D];delete P[U]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let U in P){let z=P[U];for(let D in z)h(z[D].object),delete z[D];delete P[U]}delete i[b.id]}function w(b){for(let P in i){let U=i[P];if(U[b.id]===void 0)continue;let z=U[b.id];for(let D in z)h(z[D].object),delete z[D];delete U[b.id]}}function S(){M(),r=!0,a!==s&&(a=s,l(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function $v(n,e,t){let i;function s(l){i=l}function a(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function r(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),t.update(h,i,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let m=0;for(let f=0;f<d;f++)m+=h[f];t.update(m,i,1)}function c(l,h,d,p){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<l.length;f++)r(l[f],h[f],p[f]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,d);let f=0;for(let v=0;v<d;v++)f+=h[v]*p[v];t.update(f,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function qv(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Dn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let S=w===Za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ri&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==kn&&!S)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=f>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function Yv(n){let e=this,t=null,i=0,s=!1,a=!1,r=new In,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||i!==0||s;return s=p,i=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,m){let f=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,u=n.get(d);if(!s||f===null||f.length===0||a&&!g)a?h(null):l();else{let y=a?0:i,_=y*4,x=u.clippingState||null;c.value=x,x=h(f,p,_,m);for(let R=0;R!==_;++R)x[R]=t[R];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,p,m,f){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,f!==!0||g===null){let u=m+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,x=m;_!==v;++_,x+=4)r.copy(d[_]).applyMatrix4(y,o),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Zv(n){let e=new WeakMap;function t(r,o){return o===nl?r.mapping=zs:o===il&&(r.mapping=Os),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===nl||o===il)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new zl(c.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var ro=class extends so{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,Wd=[.125,.215,.35,.446,.526,.582],$i=20,Uc=new ro,Xd=new We,Nc=null,zc=0,Oc=0,Fc=!1,Wi=(1+Math.sqrt(5))/2,ws=1/Wi,$d=[new I(-Wi,ws,0),new I(Wi,ws,0),new I(-ws,0,Wi),new I(ws,0,Wi),new I(0,Wi,-ws),new I(0,Wi,ws),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Nc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,zc,Oc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Za,format:Dn,colorSpace:Js,depthBuffer:!1},s=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jv(a)),this._blurMaterial=Jv(a,e,t)}return s}_compileMaterial(e){let t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,i,s){let o=new Wt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Xd),h.toneMapping=Ri,h.autoClear=!1;let m=new Qe({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),f=new Q(new Oe,m),v=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(Xd),v=!0);for(let u=0;u<6;u++){let y=u%3;y===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):y===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let _=this._cubeSize;Lr(s,y*_,u>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(f,o),h.render(e,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===zs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Q(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let c=this._cubeSize;Lr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,Uc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=$d[(s-a-1)%$d.length];this._blur(e,a-1,a,r,o)}t.autoClear=i}_blur(e,t,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Q(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*$i-1),v=a/f,g=isFinite(a)?1+Math.floor(h*v):$i;g>$i&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);let u=[],y=0;for(let w=0;w<$i;++w){let S=w/v,M=Math.exp(-S*S/2);u.push(M),w===0?y+=M:w<g&&(y+=2*M)}for(let w=0;w<u.length;w++)u[w]=u[w]/y;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=f,p.mipInt.value=_-i;let x=this._sizeLods[s],R=3*x*(s>_-Rs?s-_+Rs:0),E=4*(this._cubeSize-x);Lr(t,R,E,3*x,2*x),c.setRenderTarget(t),c.render(d,Uc)}};function jv(n){let e=[],t=[],i=[],s=n,a=n-Rs+1+Wd.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let c=1/o;r>n-Rs?c=Wd[r-n+Rs-1]:r===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,f=6,v=3,g=2,u=1,y=new Float32Array(v*f*m),_=new Float32Array(g*f*m),x=new Float32Array(u*f*m);for(let E=0;E<m;E++){let w=E%3*2/3-1,S=E>2?0:-1,M=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];y.set(M,v*f*E),_.set(p,g*f*E);let b=[E,E,E,E,E,E];x.set(b,u*f*E)}let R=new bt;R.setAttribute("position",new Jt(y,v)),R.setAttribute("uv",new Jt(_,g)),R.setAttribute("faceIndex",new Jt(x,u)),e.push(R),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qd(n,e,t){let i=new ci(n,e,t);return i.texture.mapping=Ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Jv(n,e,t){let i=new Float32Array($i),s=new I(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Yd(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Zd(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===nl||c===il,h=c===zs||c===Os;if(l||h){let d=e.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Gs(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Gs(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function Qv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ba("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ex(n,e,t,i){let s={},a=new WeakMap;function r(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);for(let f in p.morphAttributes){let v=p.morphAttributes[f];for(let g=0,u=v.length;g<u;g++)e.remove(v[g])}p.removeEventListener("dispose",r),delete s[p.id];let m=a.get(p);m&&(e.remove(m),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let f in p)e.update(p[f],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let f in m){let v=m[f];for(let g=0,u=v.length;g<u;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(d){let p=[],m=d.index,f=d.attributes.position,v=0;if(m!==null){let y=m.array;v=m.version;for(let _=0,x=y.length;_<x;_+=3){let R=y[_+0],E=y[_+1],w=y[_+2];p.push(R,E,E,w,w,R)}}else if(f!==void 0){let y=f.array;v=f.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let R=_+0,E=_+1,w=_+2;p.push(R,E,E,w,w,R)}}else return;let g=new(Gh(p)?io:no)(p,1);g.version=v;let u=a.get(d);u&&e.remove(u),a.set(d,g)}function h(d){let p=a.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&l(d)}else l(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function tx(n,e,t){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function c(p,m){n.drawElements(i,m,a,p*r),t.update(m,i,1)}function l(p,m,f){f!==0&&(n.drawElementsInstanced(i,m,a,p*r,f),t.update(m,i,f))}function h(p,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,p,0,f);let g=0;for(let u=0;u<f;u++)g+=m[u];t.update(g,i,1)}function d(p,m,f,v){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/r,m[u],v[u]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,a,p,0,v,0,f);let u=0;for(let y=0;y<f;y++)u+=m[y]*v[y];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function nx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ix(n,e,t){let i=new WeakMap,s=new vt;function a(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==d){let M=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;m===!0&&(_=1),f===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*R*4*d),w=new eo(E,x,R,d);w.type=kn,w.needsUpdate=!0;let S=_*4;for(let b=0;b<d;b++){let P=g[b],U=u[b],z=y[b],D=x*R*4*b;for(let k=0;k<P.count;k++){let F=k*S;m===!0&&(s.fromBufferAttribute(P,k),E[D+F+0]=s.x,E[D+F+1]=s.y,E[D+F+2]=s.z,E[D+F+3]=0),f===!0&&(s.fromBufferAttribute(U,k),E[D+F+4]=s.x,E[D+F+5]=s.y,E[D+F+6]=s.z,E[D+F+7]=0),v===!0&&(s.fromBufferAttribute(z,k),E[D+F+8]=s.x,E[D+F+9]=s.y,E[D+F+10]=s.z,E[D+F+11]=z.itemSize===4?s.w:1)}}p={count:d,texture:w,size:new ce(x,R)},i.set(o,p),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let f=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:a}}function sx(n,e,t,i){let s=new WeakMap;function a(c){let l=i.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function r(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}var oo=class extends dn{constructor(e,t,i,s,a,r,o,c,l,h=Ls){if(h!==Ls&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ls&&(i=Zi),i===void 0&&h===Hs&&(i=Fs),super(null,s,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$h=new dn,jd=new oo(1,1),qh=new eo,Yh=new Ul,Zh=new ao,Jd=[],Kd=[],Qd=new Float32Array(16),eh=new Float32Array(9),th=new Float32Array(4);function Ks(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Jd[s];if(a===void 0&&(a=new Float32Array(s),Jd[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lo(n,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,i))return;th.set(i),n.uniformMatrix2fv(this.addr,!1,th),kt(t,i)}}function ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,i))return;eh.set(i),n.uniformMatrix3fv(this.addr,!1,eh),kt(t,i)}}function dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),kt(t,i)}}function hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function _x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(jd.compareFunction=kh,a=jd):a=$h,t.setTexture2D(e||a,s)}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yh,s)}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Zh,s)}function Ex(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qh,s)}function Sx(n){switch(n){case 5126:return ax;case 35664:return rx;case 35665:return ox;case 35666:return cx;case 35674:return lx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return hx;case 35667:case 35671:return px;case 35668:case 35672:return fx;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return vx;case 36295:return xx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Ex}}function wx(n,e){n.uniform1fv(this.addr,e)}function Tx(n,e){let t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function Ax(n,e){let t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function Rx(n,e){let t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function Cx(n,e){let t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Px(n,e){let t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lx(n,e){let t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ix(n,e){n.uniform1iv(this.addr,e)}function Dx(n,e){n.uniform2iv(this.addr,e)}function Ux(n,e){n.uniform3iv(this.addr,e)}function Nx(n,e){n.uniform4iv(this.addr,e)}function zx(n,e){n.uniform1uiv(this.addr,e)}function Ox(n,e){n.uniform2uiv(this.addr,e)}function Fx(n,e){n.uniform3uiv(this.addr,e)}function Hx(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){let i=this.cache,s=e.length,a=Lo(t,s);Ht(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||$h,a[r])}function Bx(n,e,t){let i=this.cache,s=e.length,a=Lo(t,s);Ht(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Yh,a[r])}function Gx(n,e,t){let i=this.cache,s=e.length,a=Lo(t,s);Ht(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Zh,a[r])}function Vx(n,e,t){let i=this.cache,s=e.length,a=Lo(t,s);Ht(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||qh,a[r])}function Wx(n){switch(n){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Ix;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return zx;case 36294:return Ox;case 36295:return Fx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}var Ol=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}},Fl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}},Hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function nh(n,e){n.seq.push(e),n.map[e.id]=e}function Xx(n,e,t){let i=n.name,s=i.length;for(Hc.lastIndex=0;;){let a=Hc.exec(i),r=Hc.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){nh(t,l===void 0?new Ol(o,n,e):new Fl(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Hl(o),nh(t,d)),t=d}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Xx(a,r,this)}}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function ih(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $x=37297,qx=0;function Yx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var sh=new Ze;function Zx(n){rt._getMatrix(sh,rt.workingColorSpace,n);let e=`mat3( ${sh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Po:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ah(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Yx(n.getShaderSource(e),r)}else return s}function jx(n,e){let t=Zx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jx(n,e){let t;switch(e){case cm:t="Linear";break;case lm:t="Reinhard";break;case um:t="Cineon";break;case dm:t="ACESFilmic";break;case pm:t="AgX";break;case fu:t="Neutral";break;case hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ir=new I;function Kx(){rt.getLuminanceCoefficients(Ir);let n=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function ey(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ty(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Ma(n){return n!==""}function rh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function oh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(ny,sy)}var iy=new Map;function sy(n,e){let t=je[e];if(t===void 0){let i=iy.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kl(t)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(ay,ry)}function ry(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function lh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function oy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ao?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function cy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case Os:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ly(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function uy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ch:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case om:e="ENVMAP_BLENDING_ADD";break}return e}function dy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function hy(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,c=oy(t),l=cy(t),h=ly(t),d=uy(t),p=dy(t),m=Qx(t),f=ey(a),v=s.createProgram(),g,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ma).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ma).join(`
`),u.length>0&&(u+=`
`)):(g=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),u=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?je.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),r=kl(r),r=rh(r,t),r=oh(r,t),o=kl(o),o=rh(o,t),o=oh(o,t),r=ch(r),o=ch(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=y+g+r,x=y+u+o,R=ih(s,s.VERTEX_SHADER,_),E=ih(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(R).trim(),D=s.getShaderInfoLog(E).trim(),k=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,E);else{let V=ah(s,R,"vertex"),O=ah(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+V+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||D==="")&&(F=!1);F&&(P.diagnostics={runnable:k,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:D,prefix:u}})}s.deleteShader(R),s.deleteShader(E),S=new Us(s,v),M=ty(s,v)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,$x)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}var py=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gl(e),t.set(e,i)),i}},Gl=class{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}};function fy(n,e,t,i,s,a,r){let o=new to,c=new Bl,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,P,U,z){let D=U.fog,k=z.geometry,F=M.isMeshStandardMaterial?U.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),O=V&&V.mapping===Ro?V.image.height:null,j=f[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=ne!==void 0?ne.length:0,ye=0;k.morphAttributes.position!==void 0&&(ye=1),k.morphAttributes.normal!==void 0&&(ye=2),k.morphAttributes.color!==void 0&&(ye=3);let Se,X,de,Pe;if(j){let pt=Fn[j];Se=pt.vertexShader,X=pt.fragmentShader}else Se=M.vertexShader,X=M.fragmentShader,c.update(M),de=c.getVertexShaderID(M),Pe=c.getFragmentShaderID(M);let me=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ge=z.isInstancedMesh===!0,Ae=z.isBatchedMesh===!0,Ge=!!M.map,ie=!!M.matcap,N=!!V,A=!!M.aoMap,ee=!!M.lightMap,q=!!M.bumpMap,he=!!M.normalMap,re=!!M.displacementMap,Te=!!M.emissiveMap,be=!!M.metalnessMap,L=!!M.roughnessMap,T=M.anisotropy>0,$=M.clearcoat>0,W=M.dispersion>0,Y=M.iridescence>0,Z=M.sheen>0,oe=M.transmission>0,ae=T&&!!M.anisotropyMap,ve=$&&!!M.clearcoatMap,ke=$&&!!M.clearcoatNormalMap,pe=$&&!!M.clearcoatRoughnessMap,Me=Y&&!!M.iridescenceMap,He=Y&&!!M.iridescenceThicknessMap,ze=Z&&!!M.sheenColorMap,Le=Z&&!!M.sheenRoughnessMap,Je=!!M.specularMap,Ve=!!M.specularColorMap,at=!!M.specularIntensityMap,H=oe&&!!M.transmissionMap,_e=oe&&!!M.thicknessMap,te=!!M.gradientMap,se=!!M.alphaMap,we=M.alphaTest>0,Re=!!M.alphaHash,qe=!!M.extensions,It=Ri;M.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(It=n.toneMapping);let qt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:X,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:Pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ae,batchingColor:Ae&&z._colorsTexture!==null,instancing:ge,instancingColor:ge&&z.instanceColor!==null,instancingMorph:ge&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Js,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:ie,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:O,aoMap:A,lightMap:ee,bumpMap:q,normalMap:he,displacementMap:p&&re,emissiveMap:Te,normalMapObjectSpace:he&&M.normalMapType===vm,normalMapTangentSpace:he&&M.normalMapType===bu,metalnessMap:be,roughnessMap:L,anisotropy:T,anisotropyMap:ae,clearcoat:$,clearcoatMap:ve,clearcoatNormalMap:ke,clearcoatRoughnessMap:pe,dispersion:W,iridescence:Y,iridescenceMap:Me,iridescenceThicknessMap:He,sheen:Z,sheenColorMap:ze,sheenRoughnessMap:Le,specularMap:Je,specularColorMap:Ve,specularIntensityMap:at,transmission:oe,transmissionMap:H,thicknessMap:_e,gradientMap:te,opaque:M.transparent===!1&&M.blending===Ps&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:we,alphaHash:Re,combine:M.combine,mapUv:Ge&&v(M.map.channel),aoMapUv:A&&v(M.aoMap.channel),lightMapUv:ee&&v(M.lightMap.channel),bumpMapUv:q&&v(M.bumpMap.channel),normalMapUv:he&&v(M.normalMap.channel),displacementMapUv:re&&v(M.displacementMap.channel),emissiveMapUv:Te&&v(M.emissiveMap.channel),metalnessMapUv:be&&v(M.metalnessMap.channel),roughnessMapUv:L&&v(M.roughnessMap.channel),anisotropyMapUv:ae&&v(M.anisotropyMap.channel),clearcoatMapUv:ve&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ke&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:He&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(M.sheenRoughnessMap.channel),specularMapUv:Je&&v(M.specularMap.channel),specularColorMapUv:Ve&&v(M.specularColorMap.channel),specularIntensityMapUv:at&&v(M.specularIntensityMap.channel),transmissionMapUv:H&&v(M.transmissionMap.channel),thicknessMapUv:_e&&v(M.thicknessMap.channel),alphaMapUv:se&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(Ge||se),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:fe,skinning:z.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===jt,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&M.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function u(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let b=f[M.type],P;if(b){let U=Fn[b];P=s0.clone(U.uniforms)}else P=M.uniforms;return P}function R(M,b){let P;for(let U=0,z=h.length;U<z;U++){let D=h[U];if(D.cacheKey===b){P=D,++P.usedTimes;break}}return P===void 0&&(P=new hy(n,b,M,a),h.push(P)),P}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:S}}function my(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function gy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dh(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d,p,m,f,v,g){let u=n[e];return u===void 0?(u={id:d.id,object:d,geometry:p,material:m,groupOrder:f,renderOrder:d.renderOrder,z:v,group:g},n[e]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=m,u.groupOrder=f,u.renderOrder=d.renderOrder,u.z=v,u.group=g),e++,u}function o(d,p,m,f,v,g){let u=r(d,p,m,f,v,g);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function c(d,p,m,f,v,g){let u=r(d,p,m,f,v,g);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function l(d,p){t.length>1&&t.sort(d||gy),i.length>1&&i.sort(p||uh),s.length>1&&s.sort(p||uh)}function h(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function vy(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new dh,n.set(i,[r])):s>=a.length?(r=new dh,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new We};break;case"SpotLight":t={position:new I,direction:new I,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function yy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _y=0;function by(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function My(n){let e=new xy,t=yy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,a=new tt,r=new tt;function o(l){let h=0,d=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,f=0,v=0,g=0,u=0,y=0,_=0,x=0,R=0,E=0,w=0;l.sort(by);for(let M=0,b=l.length;M<b;M++){let P=l[M],U=P.color,z=P.intensity,D=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*z,d+=U.g*z,p+=U.b*z;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],z);w++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,O=t.get(P);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=P.shadow.matrix,y++}i.directional[m]=F,m++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(U).multiplyScalar(z),F.distance=D,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;let V=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,V.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=V.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=k,x++}v++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(U).multiplyScalar(z),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=F,g++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let V=P.shadow,O=t.get(P);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,i.pointShadow[f]=O,i.pointShadowMap[f]=k,i.pointShadowMatrix[f]=P.shadow.matrix,_++}i.point[f]=F,f++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(z),F.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[u]=F,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let S=i.hash;(S.directionalLength!==m||S.pointLength!==f||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==u||S.numDirectionalShadows!==y||S.numPointShadows!==_||S.numSpotShadows!==x||S.numSpotMaps!==R||S.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=f,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,S.directionalLength=m,S.pointLength=f,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=u,S.numDirectionalShadows=y,S.numPointShadows=_,S.numSpotShadows=x,S.numSpotMaps=R,S.numLightProbes=w,i.version=_y++)}function c(l,h){let d=0,p=0,m=0,f=0,v=0,g=h.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let _=l[u];if(_.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let x=i.rectArea[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),r.identity(),a.copy(_.matrixWorld),a.premultiply(g),r.extractRotation(a),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),f++}else if(_.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function hh(n){let e=new My(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function r(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Ey(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new hh(n),e.set(s,[o])):a>=r.length?(o=new hh(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vl=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ty(n,e,t){let i=new Ra,s=new ce,a=new ce,r=new vt,o=new Vl({depthPacking:gm}),c=new Wl,l={},h=t.maxTextureSize,d={[Bn]:Xt,[Xt]:Bn,[jt]:jt},p=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let f=new bt;f.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Q(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let u=this.type;this.render=function(E,w,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ai),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=u!==ni&&this.type===ni,D=u===ni&&this.type!==ni;for(let k=0,F=E.length;k<F;k++){let V=E[k],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),a.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/j.x),s.x=a.x*j.x,O.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/j.y),s.y=a.y*j.y,O.mapSize.y=a.y)),O.map===null||z===!0||D===!0){let ue=this.type!==ni?{minFilter:ln,magFilter:ln}:{};O.map!==null&&O.map.dispose(),O.map=new ci(s.x,s.y,ue),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ne=O.getViewportCount();for(let ue=0;ue<ne;ue++){let ye=O.getViewport(ue);r.set(a.x*ye.x,a.y*ye.y,a.x*ye.z,a.y*ye.w),U.viewport(r),O.updateMatrices(V,ue),i=O.getFrustum(),x(w,S,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===ni&&y(O,S),O.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,P)};function y(E,w){let S=e.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,S,p,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,S,m,v,null)}function _(E,w,S,M){let b=null,P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=S.isPointLight===!0?c:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=b.uuid,z=w.uuid,D=l[U];D===void 0&&(D={},l[U]=D);let k=D[z];k===void 0&&(k=b.clone(),D[z]=k,w.addEventListener("dispose",R)),b=k}if(b.visible=w.visible,b.wireframe=w.wireframe,M===ni?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=S}return b}function x(E,w,S,M,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ni)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let z=e.update(E),D=E.material;if(Array.isArray(D)){let k=z.groups;for(let F=0,V=k.length;F<V;F++){let O=k[F],j=D[O.materialIndex];if(j&&j.visible){let ne=_(E,j,M,b);E.onBeforeShadow(n,E,w,S,z,ne,O),n.renderBufferDirect(S,null,z,ne,E,O),E.onAfterShadow(n,E,w,S,z,ne,O)}}}else if(D.visible){let k=_(E,D,M,b);E.onBeforeShadow(n,E,w,S,z,k,null),n.renderBufferDirect(S,null,z,k,E,null),E.onAfterShadow(n,E,w,S,z,k,null)}}let U=E.children;for(let z=0,D=U.length;z<D;z++)x(U[z],w,S,M,b)}function R(E){E.target.removeEventListener("dispose",R);for(let S in l){let M=l[S],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Ay={[Zc]:jc,[Jc]:el,[Kc]:tl,[Ns]:Qc,[jc]:Zc,[el]:Jc,[tl]:Kc,[Qc]:Ns};function Ry(n,e){function t(){let H=!1,_e=new vt,te=null,se=new vt(0,0,0,0);return{setMask:function(we){te!==we&&!H&&(n.colorMask(we,we,we,we),te=we)},setLocked:function(we){H=we},setClear:function(we,Re,qe,It,qt){qt===!0&&(we*=It,Re*=It,qe*=It),_e.set(we,Re,qe,It),se.equals(_e)===!1&&(n.clearColor(we,Re,qe,It),se.copy(_e))},reset:function(){H=!1,te=null,se.set(-1,0,0,0)}}}function i(){let H=!1,_e=!1,te=null,se=null,we=null;return{setReversed:function(Re){if(_e!==Re){let qe=e.get("EXT_clip_control");_e?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let It=we;we=null,this.setClear(It)}_e=Re},getReversed:function(){return _e},setTest:function(Re){Re?me(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(Re){te!==Re&&!H&&(n.depthMask(Re),te=Re)},setFunc:function(Re){if(_e&&(Re=Ay[Re]),se!==Re){switch(Re){case Zc:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case Qc:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=Re}},setLocked:function(Re){H=Re},setClear:function(Re){we!==Re&&(_e&&(Re=1-Re),n.clearDepth(Re),we=Re)},reset:function(){H=!1,te=null,se=null,we=null,_e=!1}}}function s(){let H=!1,_e=null,te=null,se=null,we=null,Re=null,qe=null,It=null,qt=null;return{setTest:function(pt){H||(pt?me(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!H&&(n.stencilMask(pt),_e=pt)},setFunc:function(pt,An,Zn){(te!==pt||se!==An||we!==Zn)&&(n.stencilFunc(pt,An,Zn),te=pt,se=An,we=Zn)},setOp:function(pt,An,Zn){(Re!==pt||qe!==An||It!==Zn)&&(n.stencilOp(pt,An,Zn),Re=pt,qe=An,It=Zn)},setLocked:function(pt){H=pt},setClear:function(pt){qt!==pt&&(n.clearStencil(pt),qt=pt)},reset:function(){H=!1,_e=null,te=null,se=null,we=null,Re=null,qe=null,It=null,qt=null}}}let a=new t,r=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,m=[],f=null,v=!1,g=null,u=null,y=null,_=null,x=null,R=null,E=null,w=new We(0,0,0),S=0,M=!1,b=null,P=null,U=null,z=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=V>=2);let j=null,ne={},ue=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Se=new vt().fromArray(ue),X=new vt().fromArray(ye);function de(H,_e,te,se){let we=new Uint8Array(4),Re=n.createTexture();n.bindTexture(H,Re),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<te;qe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(_e+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Re}let Pe={};Pe[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(n.DEPTH_TEST),r.setFunc(Ns),q(!1),he(fd),me(n.CULL_FACE),A(Ai);function me(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function fe(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function ge(H,_e){return d[H]!==_e?(n.bindFramebuffer(H,_e),d[H]=_e,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_e),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ae(H,_e){let te=m,se=!1;if(H){te=p.get(_e),te===void 0&&(te=[],p.set(_e,te));let we=H.textures;if(te.length!==we.length||te[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,qe=we.length;Re<qe;Re++)te[Re]=n.COLOR_ATTACHMENT0+Re;te.length=we.length,se=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,se=!0);se&&n.drawBuffers(te)}function Ge(H){return f!==H?(n.useProgram(H),f=H,!0):!1}let ie={[Xi]:n.FUNC_ADD,[Vf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};ie[Xf]=n.MIN,ie[$f]=n.MAX;let N={[qf]:n.ZERO,[Yf]:n.ONE,[Zf]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[tm]:n.SRC_ALPHA_SATURATE,[Qf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[jf]:n.ONE_MINUS_SRC_COLOR,[Yc]:n.ONE_MINUS_SRC_ALPHA,[em]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[nm]:n.CONSTANT_COLOR,[im]:n.ONE_MINUS_CONSTANT_COLOR,[sm]:n.CONSTANT_ALPHA,[am]:n.ONE_MINUS_CONSTANT_ALPHA};function A(H,_e,te,se,we,Re,qe,It,qt,pt){if(H===Ai){v===!0&&(fe(n.BLEND),v=!1);return}if(v===!1&&(me(n.BLEND),v=!0),H!==Gf){if(H!==g||pt!==M){if((u!==Xi||x!==Xi)&&(n.blendEquation(n.FUNC_ADD),u=Xi,x=Xi),pt)switch(H){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ai:n.blendFunc(n.ONE,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ai:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,R=null,E=null,w.set(0,0,0),S=0,g=H,M=pt}return}we=we||_e,Re=Re||te,qe=qe||se,(_e!==u||we!==x)&&(n.blendEquationSeparate(ie[_e],ie[we]),u=_e,x=we),(te!==y||se!==_||Re!==R||qe!==E)&&(n.blendFuncSeparate(N[te],N[se],N[Re],N[qe]),y=te,_=se,R=Re,E=qe),(It.equals(w)===!1||qt!==S)&&(n.blendColor(It.r,It.g,It.b,qt),w.copy(It),S=qt),g=H,M=!1}function ee(H,_e){H.side===jt?fe(n.CULL_FACE):me(n.CULL_FACE);let te=H.side===Xt;_e&&(te=!te),q(te),H.blending===Ps&&H.transparent===!1?A(Ai):A(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),a.setMask(H.colorWrite);let se=H.stencilWrite;o.setTest(se),se&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Te(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(H){b!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),b=H)}function he(H){H!==Hf?(me(n.CULL_FACE),H!==P&&(H===fd?n.cullFace(n.BACK):H===kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),P=H}function re(H){H!==U&&(F&&n.lineWidth(H),U=H)}function Te(H,_e,te){H?(me(n.POLYGON_OFFSET_FILL),(z!==_e||D!==te)&&(n.polygonOffset(_e,te),z=_e,D=te)):fe(n.POLYGON_OFFSET_FILL)}function be(H){H?me(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function L(H){H===void 0&&(H=n.TEXTURE0+k-1),j!==H&&(n.activeTexture(H),j=H)}function T(H,_e,te){te===void 0&&(j===null?te=n.TEXTURE0+k-1:te=j);let se=ne[te];se===void 0&&(se={type:void 0,texture:void 0},ne[te]=se),(se.type!==H||se.texture!==_e)&&(j!==te&&(n.activeTexture(te),j=te),n.bindTexture(H,_e||Pe[H]),se.type=H,se.texture=_e)}function $(){let H=ne[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function W(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(H){Se.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Se.copy(H))}function Le(H){X.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),X.copy(H))}function Je(H,_e){let te=l.get(_e);te===void 0&&(te=new WeakMap,l.set(_e,te));let se=te.get(H);se===void 0&&(se=n.getUniformBlockIndex(_e,H.name),te.set(H,se))}function Ve(H,_e){let se=l.get(_e).get(H);c.get(_e)!==se&&(n.uniformBlockBinding(_e,se,H.__bindingPointIndex),c.set(_e,se))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,ne={},d={},p=new WeakMap,m=[],f=null,v=!1,g=null,u=null,y=null,_=null,x=null,R=null,E=null,w=new We(0,0,0),S=0,M=!1,b=null,P=null,U=null,z=null,D=null,Se.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:me,disable:fe,bindFramebuffer:ge,drawBuffers:Ae,useProgram:Ge,setBlending:A,setMaterial:ee,setFlipSided:q,setCullFace:he,setLineWidth:re,setPolygonOffset:Te,setScissorTest:be,activeTexture:L,bindTexture:T,unbindTexture:$,compressedTexImage2D:W,compressedTexImage3D:Y,texImage2D:Me,texImage3D:He,updateUBOMapping:Je,uniformBlockBinding:Ve,texStorage2D:ke,texStorage3D:pe,texSubImage2D:Z,texSubImage3D:oe,compressedTexSubImage2D:ae,compressedTexSubImage3D:ve,scissor:ze,viewport:Le,reset:at}}function ph(n,e,t,i){let s=Cy(i);switch(t){case Uh:return n*e;case zh:return n*e;case Oh:return n*e*2;case Co:return n*e/s.components*s.byteLength;case xu:return n*e/s.components*s.byteLength;case Fh:return n*e*2/s.components*s.byteLength;case yu:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case Dn:return n*e*4/s.components*s.byteLength;case _u:return n*e*4/s.components*s.byteLength;case Xr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:case cl:return Math.max(n,16)*Math.max(e,8)/4;case al:case ol:return Math.max(n,8)*Math.max(e,8)/2;case ll:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zr:case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hh:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cy(n){switch(n){case ri:case Lh:return{byteLength:1,components:1};case Aa:case Ih:case Za:return{byteLength:2,components:1};case gu:case vu:return{byteLength:2,components:4};case Zi:case mu:case kn:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Py(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,T){return m?new OffscreenCanvas(L,T):Kr("canvas")}function v(L,T,$){let W=1,Y=be(L);if((Y.width>$||Y.height>$)&&(W=$/Math.max(Y.width,Y.height)),W<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Z=Math.floor(W*Y.width),oe=Math.floor(W*Y.height);d===void 0&&(d=f(Z,oe));let ae=T?f(Z,oe):d;return ae.width=Z,ae.height=oe,ae.getContext("2d").drawImage(L,0,0,Z,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+Z+"x"+oe+")."),ae}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),L;return L}function g(L){return L.generateMipmaps}function u(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,T,$,W,Y=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=T;if(T===n.RED&&($===n.FLOAT&&(Z=n.R32F),$===n.HALF_FLOAT&&(Z=n.R16F),$===n.UNSIGNED_BYTE&&(Z=n.R8)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(Z=n.R8UI),$===n.UNSIGNED_SHORT&&(Z=n.R16UI),$===n.UNSIGNED_INT&&(Z=n.R32UI),$===n.BYTE&&(Z=n.R8I),$===n.SHORT&&(Z=n.R16I),$===n.INT&&(Z=n.R32I)),T===n.RG&&($===n.FLOAT&&(Z=n.RG32F),$===n.HALF_FLOAT&&(Z=n.RG16F),$===n.UNSIGNED_BYTE&&(Z=n.RG8)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(Z=n.RG8UI),$===n.UNSIGNED_SHORT&&(Z=n.RG16UI),$===n.UNSIGNED_INT&&(Z=n.RG32UI),$===n.BYTE&&(Z=n.RG8I),$===n.SHORT&&(Z=n.RG16I),$===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),$===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),$===n.UNSIGNED_INT&&(Z=n.RGB32UI),$===n.BYTE&&(Z=n.RGB8I),$===n.SHORT&&(Z=n.RGB16I),$===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),$===n.UNSIGNED_INT&&(Z=n.RGBA32UI),$===n.BYTE&&(Z=n.RGBA8I),$===n.SHORT&&(Z=n.RGBA16I),$===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),T===n.RGBA){let oe=Y?Po:rt.getTransfer(W);$===n.FLOAT&&(Z=n.RGBA32F),$===n.HALF_FLOAT&&(Z=n.RGBA16F),$===n.UNSIGNED_BYTE&&(Z=oe===mt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(L,T){let $;return L?T===null||T===Zi||T===Fs?$=n.DEPTH24_STENCIL8:T===kn?$=n.DEPTH32F_STENCIL8:T===Aa&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===Fs?$=n.DEPTH_COMPONENT24:T===kn?$=n.DEPTH_COMPONENT32F:T===Aa&&($=n.DEPTH_COMPONENT16),$}function R(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){let T=L.target;T.removeEventListener("dispose",E),S(T),T.isVideoTexture&&h.delete(T)}function w(L){let T=L.target;T.removeEventListener("dispose",w),b(T)}function S(L){let T=i.get(L);if(T.__webglInit===void 0)return;let $=L.source,W=p.get($);if(W){let Y=W[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&M(L),Object.keys(W).length===0&&p.delete($)}i.remove(L)}function M(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let $=L.source,W=p.get($);delete W[T.__cacheKey],r.memory.textures--}function b(L){let T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(T.__webglFramebuffer[W]))for(let Y=0;Y<T.__webglFramebuffer[W].length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[W][Y]);else n.deleteFramebuffer(T.__webglFramebuffer[W]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[W])}else{if(Array.isArray(T.__webglFramebuffer))for(let W=0;W<T.__webglFramebuffer.length;W++)n.deleteFramebuffer(T.__webglFramebuffer[W]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let W=0;W<T.__webglColorRenderbuffer.length;W++)T.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[W]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=L.textures;for(let W=0,Y=$.length;W<Y;W++){let Z=i.get($[W]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove($[W])}i.remove(L)}let P=0;function U(){P=0}function z(){let L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function D(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function k(L,T){let $=i.get(L);if(L.isVideoTexture&&re(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let W=L.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,L,T);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function F(L,T){let $=i.get(L);if(L.version>0&&$.__version!==L.version){X($,L,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function V(L,T){let $=i.get(L);if(L.version>0&&$.__version!==L.version){X($,L,T);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function O(L,T){let $=i.get(L);if(L.version>0&&$.__version!==L.version){de($,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}let j={[un]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},ne={[ln]:n.NEAREST,[fm]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},ue={[xm]:n.NEVER,[Sm]:n.ALWAYS,[ym]:n.LESS,[kh]:n.LEQUAL,[_m]:n.EQUAL,[Em]:n.GEQUAL,[bm]:n.GREATER,[Mm]:n.NOTEQUAL};function ye(L,T){if(T.type===kn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===hc||T.magFilter===hr||T.magFilter===Yi||T.minFilter===Hn||T.minFilter===hc||T.minFilter===hr||T.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,j[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,j[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,j[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ne[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==hr&&T.minFilter!==Yi||T.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Se(L,T){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));let W=T.source,Y=p.get(W);Y===void 0&&(Y={},p.set(W,Y));let Z=D(T);if(Z!==L.__cacheKey){Y[Z]===void 0&&(Y[Z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,$=!0),Y[Z].usedTimes++;let oe=Y[L.__cacheKey];oe!==void 0&&(Y[L.__cacheKey].usedTimes--,oe.usedTimes===0&&M(T)),L.__cacheKey=Z,L.__webglTexture=Y[Z].texture}return $}function X(L,T,$){let W=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=n.TEXTURE_3D);let Y=Se(L,T),Z=T.source;t.bindTexture(W,L.__webglTexture,n.TEXTURE0+$);let oe=i.get(Z);if(Z.version!==oe.__version||Y===!0){t.activeTexture(n.TEXTURE0+$);let ae=rt.getPrimaries(rt.workingColorSpace),ve=T.colorSpace===wi?null:rt.getPrimaries(T.colorSpace),ke=T.colorSpace===wi||ae===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let pe=v(T.image,!1,s.maxTextureSize);pe=Te(T,pe);let Me=a.convert(T.format,T.colorSpace),He=a.convert(T.type),ze=_(T.internalFormat,Me,He,T.colorSpace,T.isVideoTexture);ye(W,T);let Le,Je=T.mipmaps,Ve=T.isVideoTexture!==!0,at=oe.__version===void 0||Y===!0,H=Z.dataReady,_e=R(T,pe);if(T.isDepthTexture)ze=x(T.format===Hs,T.type),at&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,ze,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,ze,pe.width,pe.height,0,Me,He,null));else if(T.isDataTexture)if(Je.length>0){Ve&&at&&t.texStorage2D(n.TEXTURE_2D,_e,ze,Je[0].width,Je[0].height);for(let te=0,se=Je.length;te<se;te++)Le=Je[te],Ve?H&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Le.width,Le.height,Me,He,Le.data):t.texImage2D(n.TEXTURE_2D,te,ze,Le.width,Le.height,0,Me,He,Le.data);T.generateMipmaps=!1}else Ve?(at&&t.texStorage2D(n.TEXTURE_2D,_e,ze,pe.width,pe.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Me,He,pe.data)):t.texImage2D(n.TEXTURE_2D,0,ze,pe.width,pe.height,0,Me,He,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ve&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ze,Je[0].width,Je[0].height,pe.depth);for(let te=0,se=Je.length;te<se;te++)if(Le=Je[te],T.format!==Dn)if(Me!==null)if(Ve){if(H)if(T.layerUpdates.size>0){let we=ph(Le.width,Le.height,T.format,T.type);for(let Re of T.layerUpdates){let qe=Le.data.subarray(Re*we/Le.data.BYTES_PER_ELEMENT,(Re+1)*we/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Re,Le.width,Le.height,1,Me,qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Le.width,Le.height,pe.depth,Me,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,ze,Le.width,Le.height,pe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Le.width,Le.height,pe.depth,Me,He,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,ze,Le.width,Le.height,pe.depth,0,Me,He,Le.data)}else{Ve&&at&&t.texStorage2D(n.TEXTURE_2D,_e,ze,Je[0].width,Je[0].height);for(let te=0,se=Je.length;te<se;te++)Le=Je[te],T.format!==Dn?Me!==null?Ve?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,Le.width,Le.height,Me,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,te,ze,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?H&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Le.width,Le.height,Me,He,Le.data):t.texImage2D(n.TEXTURE_2D,te,ze,Le.width,Le.height,0,Me,He,Le.data)}else if(T.isDataArrayTexture)if(Ve){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ze,pe.width,pe.height,pe.depth),H)if(T.layerUpdates.size>0){let te=ph(pe.width,pe.height,T.format,T.type);for(let se of T.layerUpdates){let we=pe.data.subarray(se*te/pe.data.BYTES_PER_ELEMENT,(se+1)*te/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,Me,He,we)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Me,He,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,pe.width,pe.height,pe.depth,0,Me,He,pe.data);else if(T.isData3DTexture)Ve?(at&&t.texStorage3D(n.TEXTURE_3D,_e,ze,pe.width,pe.height,pe.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Me,He,pe.data)):t.texImage3D(n.TEXTURE_3D,0,ze,pe.width,pe.height,pe.depth,0,Me,He,pe.data);else if(T.isFramebufferTexture){if(at)if(Ve)t.texStorage2D(n.TEXTURE_2D,_e,ze,pe.width,pe.height);else{let te=pe.width,se=pe.height;for(let we=0;we<_e;we++)t.texImage2D(n.TEXTURE_2D,we,ze,te,se,0,Me,He,null),te>>=1,se>>=1}}else if(Je.length>0){if(Ve&&at){let te=be(Je[0]);t.texStorage2D(n.TEXTURE_2D,_e,ze,te.width,te.height)}for(let te=0,se=Je.length;te<se;te++)Le=Je[te],Ve?H&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Me,He,Le):t.texImage2D(n.TEXTURE_2D,te,ze,Me,He,Le);T.generateMipmaps=!1}else if(Ve){if(at){let te=be(pe);t.texStorage2D(n.TEXTURE_2D,_e,ze,te.width,te.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,He,pe)}else t.texImage2D(n.TEXTURE_2D,0,ze,Me,He,pe);g(T)&&u(W),oe.__version=Z.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function de(L,T,$){if(T.image.length!==6)return;let W=Se(L,T),Y=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);let Z=i.get(Y);if(Y.version!==Z.__version||W===!0){t.activeTexture(n.TEXTURE0+$);let oe=rt.getPrimaries(rt.workingColorSpace),ae=T.colorSpace===wi?null:rt.getPrimaries(T.colorSpace),ve=T.colorSpace===wi||oe===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ke=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let se=0;se<6;se++)!ke&&!pe?Me[se]=v(T.image[se],!0,s.maxCubemapSize):Me[se]=pe?T.image[se].image:T.image[se],Me[se]=Te(T,Me[se]);let He=Me[0],ze=a.convert(T.format,T.colorSpace),Le=a.convert(T.type),Je=_(T.internalFormat,ze,Le,T.colorSpace),Ve=T.isVideoTexture!==!0,at=Z.__version===void 0||W===!0,H=Y.dataReady,_e=R(T,He);ye(n.TEXTURE_CUBE_MAP,T);let te;if(ke){Ve&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Je,He.width,He.height);for(let se=0;se<6;se++){te=Me[se].mipmaps;for(let we=0;we<te.length;we++){let Re=te[we];T.format!==Dn?ze!==null?Ve?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,0,0,Re.width,Re.height,ze,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,Je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,0,0,Re.width,Re.height,ze,Le,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,Je,Re.width,Re.height,0,ze,Le,Re.data)}}}else{if(te=T.mipmaps,Ve&&at){te.length>0&&_e++;let se=be(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Je,se.width,se.height)}for(let se=0;se<6;se++)if(pe){Ve?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Me[se].width,Me[se].height,ze,Le,Me[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,Me[se].width,Me[se].height,0,ze,Le,Me[se].data);for(let we=0;we<te.length;we++){let qe=te[we].image[se].image;Ve?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,0,0,qe.width,qe.height,ze,Le,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,Je,qe.width,qe.height,0,ze,Le,qe.data)}}else{Ve?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ze,Le,Me[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,ze,Le,Me[se]);for(let we=0;we<te.length;we++){let Re=te[we];Ve?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,0,0,ze,Le,Re.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,Je,ze,Le,Re.image[se])}}}g(T)&&u(n.TEXTURE_CUBE_MAP),Z.__version=Y.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Pe(L,T,$,W,Y,Z){let oe=a.convert($.format,$.colorSpace),ae=a.convert($.type),ve=_($.internalFormat,oe,ae,$.colorSpace),ke=i.get(T),pe=i.get($);if(pe.__renderTarget=T,!ke.__hasExternalTextures){let Me=Math.max(1,T.width>>Z),He=Math.max(1,T.height>>Z);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,Z,ve,Me,He,T.depth,0,oe,ae,null):t.texImage2D(Y,Z,ve,Me,He,0,oe,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Y,pe.__webglTexture,0,q(T)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Y,pe.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(L,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let W=T.depthTexture,Y=W&&W.isDepthTexture?W.type:null,Z=x(T.stencilBuffer,Y),oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=q(T);he(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,Z,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,L)}else{let W=T.textures;for(let Y=0;Y<W.length;Y++){let Z=W[Y],oe=a.convert(Z.format,Z.colorSpace),ae=a.convert(Z.type),ve=_(Z.internalFormat,oe,ae,Z.colorSpace),ke=q(T);$&&he(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ve,T.width,T.height):he(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,ve,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ve,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(T.depthTexture);W.__renderTarget=T,(!W.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);let Y=W.__webglTexture,Z=q(T);if(T.depthTexture.format===Ls)he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0);else if(T.depthTexture.format===Hs)he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function ge(L){let T=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let W=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",Y)};W.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=W}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");fe(T.__webglFramebuffer,L)}else if($){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=n.createRenderbuffer(),me(T.__webglDepthbuffer[W],L,!1);else{let Y=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),me(T.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,Y)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(L,T,$){let W=i.get(L);T!==void 0&&Pe(W.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ge(L)}function Ge(L){let T=L.texture,$=i.get(L),W=i.get(T);L.addEventListener("dispose",w);let Y=L.textures,Z=L.isWebGLCubeRenderTarget===!0,oe=Y.length>1;if(oe||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=T.version,r.memory.textures++),Z){$.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[ae]=[];for(let ve=0;ve<T.mipmaps.length;ve++)$.__webglFramebuffer[ae][ve]=n.createFramebuffer()}else $.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)$.__webglFramebuffer[ae]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(oe)for(let ae=0,ve=Y.length;ae<ve;ae++){let ke=i.get(Y[ae]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),r.memory.textures++)}if(L.samples>0&&he(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ae=0;ae<Y.length;ae++){let ve=Y[ae];$.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ae]);let ke=a.convert(ve.format,ve.colorSpace),pe=a.convert(ve.type),Me=_(ve.internalFormat,ke,pe,ve.colorSpace,L.isXRRenderTarget===!0),He=q(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Me,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,$.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),me($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ye(n.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)Pe($.__webglFramebuffer[ae][ve],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve);else Pe($.__webglFramebuffer[ae],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(T)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let ae=0,ve=Y.length;ae<ve;ae++){let ke=Y[ae],pe=i.get(ke);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),ye(n.TEXTURE_2D,ke),Pe($.__webglFramebuffer,L,ke,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,0),g(ke)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,W.__webglTexture),ye(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)Pe($.__webglFramebuffer[ve],L,T,n.COLOR_ATTACHMENT0,ae,ve);else Pe($.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,ae,0);g(T)&&u(ae),t.unbindTexture()}L.depthBuffer&&ge(L)}function ie(L){let T=L.textures;for(let $=0,W=T.length;$<W;$++){let Y=T[$];if(g(Y)){let Z=y(L),oe=i.get(Y).__webglTexture;t.bindTexture(Z,oe),u(Z),t.unbindTexture()}}}let N=[],A=[];function ee(L){if(L.samples>0){if(he(L)===!1){let T=L.textures,$=L.width,W=L.height,Y=n.COLOR_BUFFER_BIT,Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(L),ae=T.length>1;if(ae)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ve]);let ke=i.get(T[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,$,W,0,0,$,W,Y,n.NEAREST),c===!0&&(N.length=0,A.length=0,N.push(n.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(N.push(Z),A.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ve]);let ke=i.get(T[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function q(L){return Math.min(s.maxSamples,L.samples)}function he(L){let T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function re(L){let T=r.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Te(L,T){let $=L.colorSpace,W=L.format,Y=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Js&&$!==wi&&(rt.getTransfer($)===mt?(W!==Dn||Y!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=Ae,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=he}function Ly(n,e){function t(i,s=wi){let a,r=rt.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Aa)return n.UNSIGNED_SHORT;if(i===mu)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Za)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===Dn)return n.RGBA;if(i===zh)return n.LUMINANCE;if(i===Oh)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===Co)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===Fh)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===Xr||i===$r||i===qr||i===Yr)if(r===mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Xr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Xr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===rl||i===ol||i===cl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===ul||i===dl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ll||i===ul)return r===mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===dl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hl||i===pl||i===fl||i===ml||i===gl||i===vl||i===xl||i===yl||i===_l||i===bl||i===Ml||i===El||i===Sl||i===wl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zr||i===Tl||i===Al)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Zr)return r===mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Rl||i===Cl||i===Pl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Zr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xl=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ie=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iy={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),u=this._getHandJoint(l,v);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,f=.005;l.inputState.pinching&&p>m+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Iy)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new dn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _n({vertexShader:Dy,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends oi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,m=null,f=null,v=new $l,g=t.getContextAttributes(),u=null,y=null,_=[],x=[],R=new ce,E=null,w=new Wt;w.viewport=new vt;let S=new Wt;S.viewport=new vt;let M=[w,S],b=new Xl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=_[X];return de===void 0&&(de=new Sa,_[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=_[X];return de===void 0&&(de=new Sa,_[X]=de),de.getGripSpace()},this.getHand=function(X){let de=_[X];return de===void 0&&(de=new Sa,_[X]=de),de.getHandSpace()};function z(X){let de=x.indexOf(X.inputSource);if(de===-1)return;let Pe=_[de];Pe!==void 0&&(Pe.update(X.inputSource,X.frame,l||r),Pe.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let X=0;X<_.length;X++){let de=x[X];de!==null&&(x[X]=null,_[X].disconnect(de))}P=null,U=null,v.reset(),e.setRenderTarget(u),m=null,p=null,d=null,s=null,y=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let de={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new ci(m.framebufferWidth,m.framebufferHeight,{format:Dn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let de=null,Pe=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=g.stencil?Hs:Ls,Pe=g.stencil?Fs:Zi);let fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};d=new XRWebGLBinding(s,t),p=d.createProjectionLayer(fe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new ci(p.textureWidth,p.textureHeight,{format:Dn,type:ri,depthTexture:new oo(p.textureWidth,p.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(X){for(let de=0;de<X.removed.length;de++){let Pe=X.removed[de],me=x.indexOf(Pe);me>=0&&(x[me]=null,_[me].disconnect(Pe))}for(let de=0;de<X.added.length;de++){let Pe=X.added[de],me=x.indexOf(Pe);if(me===-1){for(let ge=0;ge<_.length;ge++)if(ge>=x.length){x.push(Pe),me=ge;break}else if(x[ge]===null){x[ge]=Pe,me=ge;break}if(me===-1)break}let fe=_[me];fe&&fe.connect(Pe)}}let F=new I,V=new I;function O(X,de,Pe){F.setFromMatrixPosition(de.matrixWorld),V.setFromMatrixPosition(Pe.matrixWorld);let me=F.distanceTo(V),fe=de.projectionMatrix.elements,ge=Pe.projectionMatrix.elements,Ae=fe[14]/(fe[10]-1),Ge=fe[14]/(fe[10]+1),ie=(fe[9]+1)/fe[5],N=(fe[9]-1)/fe[5],A=(fe[8]-1)/fe[0],ee=(ge[8]+1)/ge[0],q=Ae*A,he=Ae*ee,re=me/(-A+ee),Te=re*-A;if(de.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Te),X.translateZ(re),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),fe[10]===-1)X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let be=Ae+re,L=Ge+re,T=q-Te,$=he+(me-Te),W=ie*Ge/L*be,Y=N*Ge/L*be;X.projectionMatrix.makePerspective(T,$,W,Y,be,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let de=X.near,Pe=X.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),b.near=S.near=w.near=de,b.far=S.far=w.far=Pe,(P!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,U=b.far),w.layers.mask=X.layers.mask|2,S.layers.mask=X.layers.mask|4,b.layers.mask=w.layers.mask|S.layers.mask;let me=X.parent,fe=b.cameras;j(b,me);for(let ge=0;ge<fe.length;ge++)j(fe[ge],me);fe.length===2?O(b,w,S):b.projectionMatrix.copy(w.projectionMatrix),ne(X,b,me)};function ne(X,de,Pe){Pe===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(Pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ks*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ue=null;function ye(X,de){if(h=de.getViewerPose(l||r),f=de,h!==null){let Pe=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let me=!1;Pe.length!==b.cameras.length&&(b.cameras.length=0,me=!0);for(let ge=0;ge<Pe.length;ge++){let Ae=Pe[ge],Ge=null;if(m!==null)Ge=m.getViewport(Ae);else{let N=d.getViewSubImage(p,Ae);Ge=N.viewport,ge===0&&(e.setRenderTargetTextures(y,N.colorTexture,p.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(y))}let ie=M[ge];ie===void 0&&(ie=new Wt,ie.layers.enable(ge),ie.viewport=new vt,M[ge]=ie),ie.matrix.fromArray(Ae.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ae.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ge===0&&(b.matrix.copy(ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),me===!0&&b.cameras.push(ie)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let ge=d.getDepthInformation(Pe[0]);ge&&ge.isValid&&ge.texture&&v.init(e,ge,s.renderState)}}for(let Pe=0;Pe<_.length;Pe++){let me=x[Pe],fe=_[Pe];me!==null&&fe!==void 0&&fe.update(me,de,l||r)}ue&&ue(X,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),f=null}let Se=new Xh;Se.setAnimationLoop(ye),this.setAnimationLoop=function(X){ue=X},this.dispose=function(){}}},Vi=new yn,Ny=new tt;function zy(n,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Wh(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,y,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),p(g,u),u.isMeshPhysicalMaterial&&m(g,u,x)):u.isMeshMatcapMaterial?(a(g,u),f(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),v(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?c(g,u,y,_):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Xt&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Xt&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=e.get(u),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Vi.copy(x),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(Vi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,y,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=_*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,y){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Xt&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,u){u.matcap&&(g.matcap.value=u.matcap)}function v(g,u){let y=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Oy(n,e,t,i){let s={},a={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let x=_.program;i.uniformBlockBinding(y,x)}function l(y,_){let x=s[y.id];x===void 0&&(f(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));let R=_.program;i.updateUBOMapping(y,R);let E=e.render.frame;a[y.id]!==E&&(p(y),a[y.id]=E)}function h(y){let _=d();y.__bindingPointIndex=_;let x=n.createBuffer(),R=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let _=s[y.id],x=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,w=x.length;E<w;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,b=S.length;M<b;M++){let P=S[M];if(m(P,E,M,R)===!0){let U=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],D=0;for(let k=0;k<z.length;k++){let F=z[k],V=v(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,U+D,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,_,x,R){let E=y.value,w=_+"_"+x;if(R[w]===void 0)return typeof E=="number"||typeof E=="boolean"?R[w]=E:R[w]=E.clone(),!0;{let S=R[w];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return R[w]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function f(y){let _=y.uniforms,x=0,R=16;for(let w=0,S=_.length;w<S;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,P=M.length;b<P;b++){let U=M[b],z=Array.isArray(U.value)?U.value:[U.value];for(let D=0,k=z.length;D<k;D++){let F=z[D],V=v(F),O=x%R,j=O%V.boundary,ne=O+j;x+=j,ne!==0&&R-ne<V.storage&&(x+=R-ne),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=V.storage}}}let E=x%R;return E>0&&(x+=R-E),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function u(){for(let y in s)n.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:c,update:l,dispose:u}}var co=class{constructor(e={}){let{canvas:t=Bm(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;let f=new Uint32Array(4),v=new Int32Array(4),g=null,u=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=Ri,this.toneMappingExposure=1;let x=this,R=!1,E=0,w=0,S=null,M=-1,b=null,P=new vt,U=new vt,z=null,D=new We(0),k=0,F=t.width,V=t.height,O=1,j=null,ne=null,ue=new vt(0,0,F,V),ye=new vt(0,0,F,V),Se=!1,X=new Ra,de=!1,Pe=!1,me=new tt,fe=new tt,ge=new I,Ae=new vt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function N(){return S===null?O:1}let A=i;function ee(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pu}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Re,!1),A===null){let B="webgl2";if(A=ee(B,C),A===null)throw ee(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let q,he,re,Te,be,L,T,$,W,Y,Z,oe,ae,ve,ke,pe,Me,He,ze,Le,Je,Ve,at,H;function _e(){q=new Qv(A),q.init(),Ve=new Ly(A,q),he=new qv(A,q,e,Ve),re=new Ry(A,q),he.reverseDepthBuffer&&p&&re.buffers.depth.setReversed(!0),Te=new nx(A),be=new my,L=new Py(A,q,re,be,he,Ve,Te),T=new Zv(x),$=new Kv(x),W=new l0(A),at=new Xv(A,W),Y=new ex(A,W,Te,at),Z=new sx(A,Y,W,Te),ze=new ix(A,he,L),pe=new Yv(be),oe=new fy(x,T,$,q,he,at,pe),ae=new zy(x,be),ve=new vy,ke=new Ey(q),He=new Wv(x,T,$,re,Z,m,c),Me=new Ty(x,Z,he),H=new Oy(A,Te,he,re),Le=new $v(A,q,Te),Je=new tx(A,q,Te),Te.programs=oe.programs,x.capabilities=he,x.extensions=q,x.properties=be,x.renderLists=ve,x.shadowMap=Me,x.state=re,x.info=Te}_e();let te=new ql(x,A);this.xr=te,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(F,V,!1))},this.getSize=function(C){return C.set(F,V)},this.setSize=function(C,B,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,V=B,t.width=Math.floor(C*O),t.height=Math.floor(B*O),J===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(F*O,V*O).floor()},this.setDrawingBufferSize=function(C,B,J){F=C,V=B,O=J,t.width=Math.floor(C*J),t.height=Math.floor(B*J),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,B,J,K){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,B,J,K),re.viewport(P.copy(ue).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(ye)},this.setScissor=function(C,B,J,K){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,B,J,K),re.scissor(U.copy(ye).multiplyScalar(O).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){re.setScissorTest(Se=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ne=C},this.getClearColor=function(C){return C.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(C=!0,B=!0,J=!0){let K=0;if(C){let G=!1;if(S!==null){let xe=S.texture.format;G=xe===_u||xe===yu||xe===xu}if(G){let xe=S.texture.type,Ce=xe===ri||xe===Zi||xe===Aa||xe===Fs||xe===gu||xe===vu,De=He.getClearColor(),Ue=He.getClearAlpha(),Xe=De.r,Ye=De.g,Ne=De.b;Ce?(f[0]=Xe,f[1]=Ye,f[2]=Ne,f[3]=Ue,A.clearBufferuiv(A.COLOR,0,f)):(v[0]=Xe,v[1]=Ye,v[2]=Ne,v[3]=Ue,A.clearBufferiv(A.COLOR,0,v))}else K|=A.COLOR_BUFFER_BIT}B&&(K|=A.DEPTH_BUFFER_BIT),J&&(K|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),ve.dispose(),ke.dispose(),be.dispose(),T.dispose(),$.dispose(),Z.dispose(),at.dispose(),H.dispose(),oe.dispose(),te.dispose(),te.removeEventListener("sessionstart",rd),te.removeEventListener("sessionend",od),Oi.stop()};function se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=Te.autoReset,B=Me.enabled,J=Me.autoUpdate,K=Me.needsUpdate,G=Me.type;_e(),Te.autoReset=C,Me.enabled=B,Me.autoUpdate=J,Me.needsUpdate=K,Me.type=G}function Re(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qe(C){let B=C.target;B.removeEventListener("dispose",qe),It(B)}function It(C){qt(C),be.remove(C)}function qt(C){let B=be.get(C).programs;B!==void 0&&(B.forEach(function(J){oe.releaseProgram(J)}),C.isShaderMaterial&&oe.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,J,K,G,xe){B===null&&(B=Ge);let Ce=G.isMesh&&G.matrixWorld.determinant()<0,De=zf(C,B,J,K,G);re.setMaterial(K,Ce);let Ue=J.index,Xe=1;if(K.wireframe===!0){if(Ue=Y.getWireframeAttribute(J),Ue===void 0)return;Xe=2}let Ye=J.drawRange,Ne=J.attributes.position,ct=Ye.start*Xe,_t=(Ye.start+Ye.count)*Xe;xe!==null&&(ct=Math.max(ct,xe.start*Xe),_t=Math.min(_t,(xe.start+xe.count)*Xe)),Ue!==null?(ct=Math.max(ct,0),_t=Math.min(_t,Ue.count)):Ne!=null&&(ct=Math.max(ct,0),_t=Math.min(_t,Ne.count));let Et=_t-ct;if(Et<0||Et===1/0)return;at.setup(G,K,De,J,Ue);let cn,ut=Le;if(Ue!==null&&(cn=W.get(Ue),ut=Je,ut.setIndex(cn)),G.isMesh)K.wireframe===!0?(re.setLineWidth(K.wireframeLinewidth*N()),ut.setMode(A.LINES)):ut.setMode(A.TRIANGLES);else if(G.isLine){let Fe=K.linewidth;Fe===void 0&&(Fe=1),re.setLineWidth(Fe*N()),G.isLineSegments?ut.setMode(A.LINES):G.isLineLoop?ut.setMode(A.LINE_LOOP):ut.setMode(A.LINE_STRIP)}else G.isPoints?ut.setMode(A.POINTS):G.isSprite&&ut.setMode(A.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ut.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Fe=G._multiDrawStarts,jn=G._multiDrawCounts,dt=G._multiDrawCount,Rn=Ue?W.get(Ue).bytesPerElement:1,ds=be.get(K).currentProgram.getUniforms();for(let gn=0;gn<dt;gn++)ds.setValue(A,"_gl_DrawID",gn),ut.render(Fe[gn]/Rn,jn[gn])}else if(G.isInstancedMesh)ut.renderInstances(ct,Et,G.count);else if(J.isInstancedBufferGeometry){let Fe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,jn=Math.min(J.instanceCount,Fe);ut.renderInstances(ct,Et,jn)}else ut.render(ct,Et)};function pt(C,B,J){C.transparent===!0&&C.side===jt&&C.forceSinglePass===!1?(C.side=Xt,C.needsUpdate=!0,dr(C,B,J),C.side=Bn,C.needsUpdate=!0,dr(C,B,J),C.side=jt):dr(C,B,J)}this.compile=function(C,B,J=null){J===null&&(J=C),u=ke.get(J),u.init(B),_.push(u),J.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),C!==J&&C.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),u.setupLights();let K=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xe=G.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let De=xe[Ce];pt(De,J,G),K.add(De)}else pt(xe,J,G),K.add(xe)}),_.pop(),u=null,K},this.compileAsync=function(C,B,J=null){let K=this.compile(C,B,J);return new Promise(G=>{function xe(){if(K.forEach(function(Ce){be.get(Ce).currentProgram.isReady()&&K.delete(Ce)}),K.size===0){G(C);return}setTimeout(xe,10)}q.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let An=null;function Zn(C){An&&An(C)}function rd(){Oi.stop()}function od(){Oi.start()}let Oi=new Xh;Oi.setAnimationLoop(Zn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(C){An=C,te.setAnimationLoop(C),C===null?Oi.stop():Oi.start()},te.addEventListener("sessionstart",rd),te.addEventListener("sessionend",od),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(B),B=te.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,S),u=ke.get(C,_.length),u.init(B),_.push(u),fe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(fe),Pe=this.localClippingEnabled,de=pe.init(this.clippingPlanes,Pe),g=ve.get(C,y.length),g.init(),y.push(g),te.enabled===!0&&te.isPresenting===!0){let xe=x.xr.getDepthSensingMesh();xe!==null&&dc(xe,B,-1/0,x.sortObjects)}dc(C,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(j,ne),ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ie&&He.addToRenderList(g,C),this.info.render.frame++,de===!0&&pe.beginShadows();let J=u.state.shadowsArray;Me.render(J,C,B),de===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,G=g.transmissive;if(u.setupLights(),B.isArrayCamera){let xe=B.cameras;if(G.length>0)for(let Ce=0,De=xe.length;Ce<De;Ce++){let Ue=xe[Ce];ld(K,G,C,Ue)}ie&&He.render(C);for(let Ce=0,De=xe.length;Ce<De;Ce++){let Ue=xe[Ce];cd(g,C,Ue,Ue.viewport)}}else G.length>0&&ld(K,G,C,B),ie&&He.render(C),cd(g,C,B);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(x,C,B),at.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(u=_[_.length-1],de===!0&&pe.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function dc(C,B,J,K){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){K&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let Ce=Z.update(C),De=C.material;De.visible&&g.push(C,Ce,De,J,Ae.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let Ce=Z.update(C),De=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ae.copy(Ce.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(De)){let Ue=Ce.groups;for(let Xe=0,Ye=Ue.length;Xe<Ye;Xe++){let Ne=Ue[Xe],ct=De[Ne.materialIndex];ct&&ct.visible&&g.push(C,Ce,ct,J,Ae.z,Ne)}}else De.visible&&g.push(C,Ce,De,J,Ae.z,null)}}let xe=C.children;for(let Ce=0,De=xe.length;Ce<De;Ce++)dc(xe[Ce],B,J,K)}function cd(C,B,J,K){let G=C.opaque,xe=C.transmissive,Ce=C.transparent;u.setupLightsView(J),de===!0&&pe.setGlobalState(x.clippingPlanes,J),K&&re.viewport(P.copy(K)),G.length>0&&ur(G,B,J),xe.length>0&&ur(xe,B,J),Ce.length>0&&ur(Ce,B,J),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ld(C,B,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new ci(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Za:ri,minFilter:Yi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let xe=u.state.transmissionRenderTarget[K.id],Ce=K.viewport||P;xe.setSize(Ce.z,Ce.w);let De=x.getRenderTarget();x.setRenderTarget(xe),x.getClearColor(D),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),ie&&He.render(J);let Ue=x.toneMapping;x.toneMapping=Ri;let Xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),de===!0&&pe.setGlobalState(x.clippingPlanes,K),ur(C,J,K),L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe),q.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ne=0,ct=B.length;Ne<ct;Ne++){let _t=B[Ne],Et=_t.object,cn=_t.geometry,ut=_t.material,Fe=_t.group;if(ut.side===jt&&Et.layers.test(K.layers)){let jn=ut.side;ut.side=Xt,ut.needsUpdate=!0,ud(Et,J,K,cn,ut,Fe),ut.side=jn,ut.needsUpdate=!0,Ye=!0}}Ye===!0&&(L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe))}x.setRenderTarget(De),x.setClearColor(D,k),Xe!==void 0&&(K.viewport=Xe),x.toneMapping=Ue}function ur(C,B,J){let K=B.isScene===!0?B.overrideMaterial:null;for(let G=0,xe=C.length;G<xe;G++){let Ce=C[G],De=Ce.object,Ue=Ce.geometry,Xe=K===null?Ce.material:K,Ye=Ce.group;De.layers.test(J.layers)&&ud(De,B,J,Ue,Xe,Ye)}}function ud(C,B,J,K,G,xe){C.onBeforeRender(x,B,J,K,G,xe),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(x,B,J,K,C,xe),G.transparent===!0&&G.side===jt&&G.forceSinglePass===!1?(G.side=Xt,G.needsUpdate=!0,x.renderBufferDirect(J,B,K,G,C,xe),G.side=Bn,G.needsUpdate=!0,x.renderBufferDirect(J,B,K,G,C,xe),G.side=jt):x.renderBufferDirect(J,B,K,G,C,xe),C.onAfterRender(x,B,J,K,G,xe)}function dr(C,B,J){B.isScene!==!0&&(B=Ge);let K=be.get(C),G=u.state.lights,xe=u.state.shadowsArray,Ce=G.state.version,De=oe.getParameters(C,G.state,xe,B,J),Ue=oe.getProgramCacheKey(De),Xe=K.programs;K.environment=C.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(C.isMeshStandardMaterial?$:T).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",qe),Xe=new Map,K.programs=Xe);let Ye=Xe.get(Ue);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Ce)return hd(C,De),Ye}else De.uniforms=oe.getUniforms(C),C.onBeforeCompile(De,x),Ye=oe.acquireProgram(De,Ue),Xe.set(Ue,Ye),K.uniforms=De.uniforms;let Ne=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=pe.uniform),hd(C,De),K.needsLights=Ff(C),K.lightsStateVersion=Ce,K.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.directionalShadowMap.value=G.state.directionalShadowMap,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotShadowMap.value=G.state.spotShadowMap,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMap.value=G.state.pointShadowMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function dd(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Us.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function hd(C,B){let J=be.get(C);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function zf(C,B,J,K,G){B.isScene!==!0&&(B=Ge),L.resetTextureUnits();let xe=B.fog,Ce=K.isMeshStandardMaterial?B.environment:null,De=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Js,Ue=(K.isMeshStandardMaterial?$:T).get(K.envMap||Ce),Xe=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ne=!!J.morphAttributes.position,ct=!!J.morphAttributes.normal,_t=!!J.morphAttributes.color,Et=Ri;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Et=x.toneMapping);let cn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ut=cn!==void 0?cn.length:0,Fe=be.get(K),jn=u.state.lights;if(de===!0&&(Pe===!0||C!==b)){let En=C===b&&K.id===M;pe.setState(K,C,En)}let dt=!1;K.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==jn.state.version||Fe.outputColorSpace!==De||G.isBatchedMesh&&Fe.batching===!1||!G.isBatchedMesh&&Fe.batching===!0||G.isBatchedMesh&&Fe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Fe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Fe.instancing===!1||!G.isInstancedMesh&&Fe.instancing===!0||G.isSkinnedMesh&&Fe.skinning===!1||!G.isSkinnedMesh&&Fe.skinning===!0||G.isInstancedMesh&&Fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Fe.instancingMorph===!1&&G.morphTexture!==null||Fe.envMap!==Ue||K.fog===!0&&Fe.fog!==xe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==pe.numPlanes||Fe.numIntersection!==pe.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==Ye||Fe.morphTargets!==Ne||Fe.morphNormals!==ct||Fe.morphColors!==_t||Fe.toneMapping!==Et||Fe.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Fe.__version=K.version);let Rn=Fe.currentProgram;dt===!0&&(Rn=dr(K,B,G));let ds=!1,gn=!1,da=!1,St=Rn.getUniforms(),On=Fe.uniforms;if(re.useProgram(Rn.program)&&(ds=!0,gn=!0,da=!0),K.id!==M&&(M=K.id,gn=!0),ds||b!==C){re.buffers.depth.getReversed()?(me.copy(C.projectionMatrix),Vm(me),Wm(me),St.setValue(A,"projectionMatrix",me)):St.setValue(A,"projectionMatrix",C.projectionMatrix),St.setValue(A,"viewMatrix",C.matrixWorldInverse);let vi=St.map.cameraPosition;vi!==void 0&&vi.setValue(A,ge.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&St.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,gn=!0,da=!0)}if(G.isSkinnedMesh){St.setOptional(A,G,"bindMatrix"),St.setOptional(A,G,"bindMatrixInverse");let En=G.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),St.setValue(A,"boneTexture",En.boneTexture,L))}G.isBatchedMesh&&(St.setOptional(A,G,"batchingTexture"),St.setValue(A,"batchingTexture",G._matricesTexture,L),St.setOptional(A,G,"batchingIdTexture"),St.setValue(A,"batchingIdTexture",G._indirectTexture,L),St.setOptional(A,G,"batchingColorTexture"),G._colorsTexture!==null&&St.setValue(A,"batchingColorTexture",G._colorsTexture,L));let ha=J.morphAttributes;if((ha.position!==void 0||ha.normal!==void 0||ha.color!==void 0)&&ze.update(G,J,Rn),(gn||Fe.receiveShadow!==G.receiveShadow)&&(Fe.receiveShadow=G.receiveShadow,St.setValue(A,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(On.envMap.value=Ue,On.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(On.envMapIntensity.value=B.environmentIntensity),gn&&(St.setValue(A,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&Of(On,da),xe&&K.fog===!0&&ae.refreshFogUniforms(On,xe),ae.refreshMaterialUniforms(On,K,O,V,u.state.transmissionRenderTarget[C.id]),Us.upload(A,dd(Fe),On,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Us.upload(A,dd(Fe),On,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(A,"center",G.center),St.setValue(A,"modelViewMatrix",G.modelViewMatrix),St.setValue(A,"normalMatrix",G.normalMatrix),St.setValue(A,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let En=K.uniformsGroups;for(let vi=0,xi=En.length;vi<xi;vi++){let pd=En[vi];H.update(pd,Rn),H.bind(pd,Rn)}}return Rn}function Of(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Ff(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,B,J){be.get(C.texture).__webglTexture=B,be.get(C.depthTexture).__webglTexture=J;let K=be.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let J=be.get(C);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,J=0){S=C,E=B,w=J;let K=!0,G=null,xe=!1,Ce=!1;if(C){let Ue=be.get(C);if(Ue.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(A.FRAMEBUFFER,null),K=!1;else if(Ue.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ue.__hasExternalTextures)L.rebindTextures(C,be.get(C.texture).__webglTexture,be.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ne=C.depthTexture;if(Ue.__boundDepthTexture!==Ne){if(Ne!==null&&be.has(Ne)&&(C.width!==Ne.image.width||C.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ce=!0);let Ye=be.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?G=Ye[B][J]:G=Ye[B],xe=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?G=be.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[J]:G=Ye,P.copy(C.viewport),U.copy(C.scissor),z=C.scissorTest}else P.copy(ue).multiplyScalar(O).floor(),U.copy(ye).multiplyScalar(O).floor(),z=Se;if(re.bindFramebuffer(A.FRAMEBUFFER,G)&&K&&re.drawBuffers(C,G),re.viewport(P),re.scissor(U),re.setScissorTest(z),xe){let Ue=be.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ue.__webglTexture,J)}else if(Ce){let Ue=be.get(C.texture),Xe=B||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ue.__webglTexture,J||0,Xe)}M=-1},this.readRenderTargetPixels=function(C,B,J,K,G,xe,Ce){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){re.bindFramebuffer(A.FRAMEBUFFER,De);try{let Ue=C.texture,Xe=Ue.format,Ye=Ue.type;if(!he.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-K&&J>=0&&J<=C.height-G&&A.readPixels(B,J,K,G,Ve.convert(Xe),Ve.convert(Ye),xe)}finally{let Ue=S!==null?be.get(S).__webglFramebuffer:null;re.bindFramebuffer(A.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,B,J,K,G,xe,Ce){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){let Ue=C.texture,Xe=Ue.format,Ye=Ue.type;if(!he.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-K&&J>=0&&J<=C.height-G){re.bindFramebuffer(A.FRAMEBUFFER,De);let Ne=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ne),A.bufferData(A.PIXEL_PACK_BUFFER,xe.byteLength,A.STREAM_READ),A.readPixels(B,J,K,G,Ve.convert(Xe),Ve.convert(Ye),0);let ct=S!==null?be.get(S).__webglFramebuffer:null;re.bindFramebuffer(A.FRAMEBUFFER,ct);let _t=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Gm(A,_t,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ne),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,xe),A.deleteBuffer(Ne),A.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,J=0){C.isTexture!==!0&&(ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-J),G=Math.floor(C.image.width*K),xe=Math.floor(C.image.height*K),Ce=B!==null?B.x:0,De=B!==null?B.y:0;L.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,J,0,0,Ce,De,G,xe),re.unbindTexture()},this.copyTextureToTexture=function(C,B,J=null,K=null,G=0){C.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],B=arguments[2],G=arguments[3]||0,J=null);let xe,Ce,De,Ue,Xe,Ye,Ne,ct,_t,Et=C.isCompressedTexture?C.mipmaps[G]:C.image;J!==null?(xe=J.max.x-J.min.x,Ce=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,Xe=J.min.y,Ye=J.isBox3?J.min.z:0):(xe=Et.width,Ce=Et.height,De=Et.depth||1,Ue=0,Xe=0,Ye=0),K!==null?(Ne=K.x,ct=K.y,_t=K.z):(Ne=0,ct=0,_t=0);let cn=Ve.convert(B.format),ut=Ve.convert(B.type),Fe;B.isData3DTexture?(L.setTexture3D(B,0),Fe=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Fe=A.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Fe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);let jn=A.getParameter(A.UNPACK_ROW_LENGTH),dt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Rn=A.getParameter(A.UNPACK_SKIP_PIXELS),ds=A.getParameter(A.UNPACK_SKIP_ROWS),gn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Et.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Et.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ue),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ye);let da=C.isDataArrayTexture||C.isData3DTexture,St=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let On=be.get(C),ha=be.get(B),En=be.get(On.__renderTarget),vi=be.get(ha.__renderTarget);re.bindFramebuffer(A.READ_FRAMEBUFFER,En.__webglFramebuffer),re.bindFramebuffer(A.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let xi=0;xi<De;xi++)da&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(C).__webglTexture,G,Ye+xi),C.isDepthTexture?(St&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(B).__webglTexture,G,_t+xi),A.blitFramebuffer(Ue,Xe,xe,Ce,Ne,ct,xe,Ce,A.DEPTH_BUFFER_BIT,A.NEAREST)):St?A.copyTexSubImage3D(Fe,G,Ne,ct,_t+xi,Ue,Xe,xe,Ce):A.copyTexSubImage2D(Fe,G,Ne,ct,_t+xi,Ue,Xe,xe,Ce);re.bindFramebuffer(A.READ_FRAMEBUFFER,null),re.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else St?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Fe,G,Ne,ct,_t,xe,Ce,De,cn,ut,Et.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(Fe,G,Ne,ct,_t,xe,Ce,De,cn,Et.data):A.texSubImage3D(Fe,G,Ne,ct,_t,xe,Ce,De,cn,ut,Et):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,G,Ne,ct,xe,Ce,cn,ut,Et.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,G,Ne,ct,Et.width,Et.height,cn,Et.data):A.texSubImage2D(A.TEXTURE_2D,G,Ne,ct,xe,Ce,cn,ut,Et);A.pixelStorei(A.UNPACK_ROW_LENGTH,jn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,dt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Rn),A.pixelStorei(A.UNPACK_SKIP_ROWS,ds),A.pixelStorei(A.UNPACK_SKIP_IMAGES,gn),G===0&&B.generateMipmaps&&A.generateMipmap(Fe),re.unbindTexture()},this.copyTextureToTexture3D=function(C,B,J=null,K=null,G=0){return C.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,C=arguments[2],B=arguments[3],G=arguments[4]||0),ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,J,K,G)},this.initRenderTarget=function(C){be.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){E=0,w=0,S=null,re.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var lo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var uo=class extends dn{constructor(e=null,t=1,i=1,s,a,r,o,c,l=ln,h=ln,d,p){super(null,r,o,c,l,h,s,a,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new tt,fh=new tt,Dr=[],mh=new li,Fy=new tt,va=new Q,xa=new ui,Ca=class extends Q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),mh.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),xa.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ts),fh.multiplyMatrices(i,Ts),va.matrixWorld=fh,va.raycast(e,Dr);for(let r=0,o=Dr.length;r<o;r++){let c=Dr[r];c.instanceId=a,c.object=this,t.push(c)}Dr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Co,kn));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ji=class extends Un{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new I,fo=new I,gh=new tt,ya=new ji,Ur=new ui,kc=new I,vh=new I,Yl=class extends Pt{constructor(e=new bt,t=new Ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)po.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=po.distanceTo(fo);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=a,e.ray.intersectsSphere(Ur)===!1)return;gh.copy(s).invert(),ya.copy(e.ray).applyMatrix4(gh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let m=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let v=m,g=f-1;v<g;v+=l){let u=h.getX(v),y=h.getX(v+1),_=Nr(this,e,ya,c,u,y);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(f-1),g=h.getX(m),u=Nr(this,e,ya,c,v,g);u&&t.push(u)}}else{let m=Math.max(0,r.start),f=Math.min(p.count,r.start+r.count);for(let v=m,g=f-1;v<g;v+=l){let u=Nr(this,e,ya,c,v,v+1);u&&t.push(u)}if(this.isLineLoop){let v=Nr(this,e,ya,c,f-1,m);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Nr(n,e,t,i,s,a){let r=n.geometry.attributes.position;if(po.fromBufferAttribute(r,s),fo.fromBufferAttribute(r,a),t.distanceSqToSegment(po,fo,kc,vh)>i)return;kc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:vh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var xh=new I,yh=new I,Pa=class extends Yl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)xh.fromBufferAttribute(t,s),yh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xh.distanceTo(yh);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends Un{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_h=new tt,Zl=new ji,zr=new ui,Or=new I,La=class extends Pt{constructor(e=new bt,t=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(s),zr.radius+=a,e.ray.intersectsSphere(zr)===!1)return;_h.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(_h);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let p=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let f=p,v=m;f<v;f++){let g=l.getX(f);Or.fromBufferAttribute(d,g),bh(Or,g,c,s,e,t,this)}}else{let p=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let f=p,v=m;f<v;f++)Or.fromBufferAttribute(d,f),bh(Or,f,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function bh(n,e,t,i,s,a,r){let o=Zl.distanceSqToPoint(n);if(o<t){let c=new I;Zl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Dt=class extends dn{constructor(e,t,i,s,a,r,o,c,l){super(e,t,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,a=i.length,r;t?r=t:r=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(a-1);let h=i[s],p=i[s+1]-h,m=(r-h)/p;return(s+m)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new ce:new I);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],a=[],r=[],o=new I,c=new tt;for(let m=0;m<=e;m++){let f=m/e;s[m]=this.getTangentAt(f,new I)}a[0]=new I,r[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),r[m]=r[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ot(s[m-1].dot(s[m]),-1,1));a[m].applyMatrix4(c.makeRotationAxis(o,f))}r[m].crossVectors(s[m],a[m])}if(t===!0){let m=Math.acos(Ot(a[0].dot(a[e]),-1,1));m/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let f=1;f<=e;f++)a[f].applyMatrix4(c.makeRotationAxis(s[f],m*f)),r[f].crossVectors(s[f],a[f])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends wn{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*d+this.aX,l=p*d+m*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jl=class extends Ia{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,e=0,t=0,i=0;function s(a,r,o,c){n=a,e=o,t=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,d){let p=(r-a)/l-(o-a)/(l+h)+(o-r)/h,m=(o-r)/h-(c-r)/(h+d)+(c-o)/d;p*=h,m*=h,s(r,o,p,m)},calc:function(a){let r=a*a,o=r*a;return n+e*a+t*r+i*o}}}var Fr=new I,Bc=new Su,Gc=new Su,Vc=new Su,Da=class extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(Fr.subVectors(s[0],s[1]).add(s[0]),l=Fr);let d=s[o%a],p=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Fr.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),Bc.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,f,v,g),Gc.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,f,v,g),Vc.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,f,v,g)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Gc.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Vc.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return i.set(Bc.calc(c),Gc.calc(c),Vc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mh(n,e,t,i,s){let a=(i-e)*.5,r=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+r)*c+(-3*t+3*i-2*a-r)*o+a*n+t}function Hy(n,e){let t=1-n;return t*t*e}function ky(n,e){return 2*(1-n)*n*e}function By(n,e){return n*n*e}function wa(n,e,t,i){return Hy(n,e)+ky(n,t)+By(n,i)}function Gy(n,e){let t=1-n;return t*t*t*e}function Vy(n,e){let t=1-n;return 3*t*t*n*e}function Wy(n,e){return 3*(1-n)*n*n*e}function Xy(n,e){return n*n*n*e}function Ta(n,e,t,i,s){return Gy(n,e)+Vy(n,t)+Wy(n,i)+Xy(n,s)}var mo=class extends wn{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ta(e,s.x,a.x,r.x,o.x),Ta(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends wn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ta(e,s.x,a.x,r.x,o.x),Ta(e,s.y,a.y,r.y,o.y),Ta(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends wn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends wn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends wn{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(wa(e,s.x,a.x,r.x),wa(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends wn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(wa(e,s.x,a.x,r.x),wa(e,s.y,a.y,r.y),wa(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Mh(o,c.x,l.x,h.x,d.x),Mh(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},yo=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:Da,CubicBezierCurve:mo,CubicBezierCurve3:Jl,EllipseCurve:Ia,LineCurve:go,LineCurve3:Ua,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Xs,SplineCurve:xo}),Na=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new yo[s.type]().fromJSON(s))}return this}},za=class extends Na{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new go(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new vo(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){let o=new mo(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,a,r,o,c),this}absellipse(e,t,i,s,a,r,o,c){let l=new Ia(e,t,i,s,a,r,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oa=class n extends bt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);let a=[],r=[],o=[],c=[],l=[],h=1/t,d=new I,p=new ce,m=new I,f=new I,v=new I,g=0,u=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,m.x=u*1,m.y=-g,m.z=u*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,m.x=u*1,m.y=-g,m.z=u*0,f.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(f)}for(let y=0;y<=t;y++){let _=i+y*h*s,x=Math.sin(_),R=Math.cos(_);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*x,d.y=e[E].y,d.z=e[E].x*R,r.push(d.x,d.y,d.z),p.x=y/t,p.y=E/(e.length-1),o.push(p.x,p.y);let w=c[3*E+0]*x,S=c[3*E+1],M=c[3*E+0]*R;l.push(w,S,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,R=x,E=x+e.length,w=x+e.length+1,S=x+1;a.push(R,E,S),a.push(w,S,E)}this.setIndex(a),this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Fa=class n extends Oa{constructor(e=1,t=1,i=4,s=8){let a=new za;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Pi=class n extends bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],c=[],l=new I,h=new ce;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let m=i+d/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[p]/e+1)/2,h.y=(r[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class n extends bt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),a=Math.floor(a);let h=[],d=[],p=[],m=[],f=0,v=[],g=i/2,u=0;y(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(m,2));function y(){let x=new I,R=new I,E=0,w=(t-e)/i;for(let S=0;S<=a;S++){let M=[],b=S/a,P=b*(t-e)+e;for(let U=0;U<=s;U++){let z=U/s,D=z*c+o,k=Math.sin(D),F=Math.cos(D);R.x=P*k,R.y=-b*i+g,R.z=P*F,d.push(R.x,R.y,R.z),x.set(k,w,F).normalize(),p.push(x.x,x.y,x.z),m.push(z,1-b),M.push(f++)}v.push(M)}for(let S=0;S<s;S++)for(let M=0;M<a;M++){let b=v[M][S],P=v[M+1][S],U=v[M+1][S+1],z=v[M][S+1];(e>0||M!==0)&&(h.push(b,P,z),E+=3),(t>0||M!==a-1)&&(h.push(P,U,z),E+=3)}l.addGroup(u,E,0),u+=E}function _(x){let R=f,E=new ce,w=new I,S=0,M=x===!0?e:t,b=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*b,0),p.push(0,b,0),m.push(.5,.5),f++;let P=f;for(let U=0;U<=s;U++){let D=U/s*c+o,k=Math.cos(D),F=Math.sin(D);w.x=M*F,w.y=g*b,w.z=M*k,d.push(w.x,w.y,w.z),p.push(0,b,0),E.x=k*.5+.5,E.y=F*.5*b+.5,m.push(E.x,E.y),f++}for(let U=0;U<s;U++){let z=R+U,D=P+U;x===!0?h.push(D,D+1,z):h.push(D+1,D,z),S+=3}l.addGroup(u,S,x===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$s=class n extends nt{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_o=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),l(i),h(),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(a.slice(),3)),this.setAttribute("uv",new $e(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new I,x=new I,R=new I;for(let E=0;E<t.length;E+=3)m(t[E+0],_),m(t[E+1],x),m(t[E+2],R),c(_,x,R,y)}function c(y,_,x,R){let E=R+1,w=[];for(let S=0;S<=E;S++){w[S]=[];let M=y.clone().lerp(x,S/E),b=_.clone().lerp(x,S/E),P=E-S;for(let U=0;U<=P;U++)U===0&&S===E?w[S][U]=M:w[S][U]=M.clone().lerp(b,U/P)}for(let S=0;S<E;S++)for(let M=0;M<2*(E-S)-1;M++){let b=Math.floor(M/2);M%2===0?(p(w[S][b+1]),p(w[S+1][b]),p(w[S][b])):(p(w[S][b+1]),p(w[S+1][b+1]),p(w[S+1][b]))}}function l(y){let _=new I;for(let x=0;x<a.length;x+=3)_.x=a[x+0],_.y=a[x+1],_.z=a[x+2],_.normalize().multiplyScalar(y),a[x+0]=_.x,a[x+1]=_.y,a[x+2]=_.z}function h(){let y=new I;for(let _=0;_<a.length;_+=3){y.x=a[_+0],y.y=a[_+1],y.z=a[_+2];let x=g(y)/2/Math.PI+.5,R=u(y)/Math.PI+.5;r.push(x,1-R)}f(),d()}function d(){for(let y=0;y<r.length;y+=6){let _=r[y+0],x=r[y+2],R=r[y+4],E=Math.max(_,x,R),w=Math.min(_,x,R);E>.9&&w<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),R<.2&&(r[y+4]+=1))}}function p(y){a.push(y.x,y.y,y.z)}function m(y,_){let x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function f(){let y=new I,_=new I,x=new I,R=new I,E=new ce,w=new ce,S=new ce;for(let M=0,b=0;M<a.length;M+=9,b+=6){y.set(a[M+0],a[M+1],a[M+2]),_.set(a[M+3],a[M+4],a[M+5]),x.set(a[M+6],a[M+7],a[M+8]),E.set(r[b+0],r[b+1]),w.set(r[b+2],r[b+3]),S.set(r[b+4],r[b+5]),R.copy(y).add(_).add(x).divideScalar(3);let P=g(R);v(E,b+0,y,P),v(w,b+2,_,P),v(S,b+4,x,P)}}function v(y,_,x,R){R<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},bo=class n extends _o{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Hr=new I,kr=new I,Wc=new I,Br=new Ti,Ha=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),a=Math.cos(Is*t),r=e.getIndex(),o=e.getAttribute("position"),c=r?r.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),p={},m=[];for(let f=0;f<c;f+=3){r?(l[0]=r.getX(f),l[1]=r.getX(f+1),l[2]=r.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:v,b:g,c:u}=Br;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),u.fromBufferAttribute(o,l[2]),Br.getNormal(Wc),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,x=d[y],R=d[_],E=Br[h[y]],w=Br[h[_]],S=`${x}_${R}`,M=`${R}_${x}`;M in p&&p[M]?(Wc.dot(p[M].normal)<=a&&(m.push(E.x,E.y,E.z),m.push(w.x,w.y,w.z)),p[M]=null):S in p||(p[S]={index0:l[y],index1:l[_],normal:Wc.clone()})}}for(let f in p)if(p[f]){let{index0:v,index1:g}=p[f];Hr.fromBufferAttribute(o,v),kr.fromBufferAttribute(o,g),m.push(Hr.x,Hr.y,Hr.z),m.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new $e(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qt=class extends za{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new za().fromJSON(s))}return this}},$y={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,a=jh(n,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,c,l,h,d,p,m;if(i&&(a=Jy(n,e,a,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let f=t;f<s;f+=t)d=n[f],p=n[f+1],d<o&&(o=d),p<c&&(c=p),d>l&&(l=d),p>h&&(h=p);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return ka(a,r,t,o,c,m,0),r}};function jh(n,e,t,i,s){let a,r;if(s===c_(n,e,t,i)>0)for(a=e;a<t;a+=i)r=Eh(a,n[a],n[a+1],r);else for(a=t-i;a>=e;a-=i)r=Eh(a,n[a],n[a+1],r);return r&&Io(r,r.next)&&(Ga(r),r=r.next),r}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Io(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ka(n,e,t,i,s,a,r){if(!n)return;!r&&a&&n_(n,i,s,a);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,a?Yy(n,i,s,a):qy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ga(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=Zy(Ki(n),e,t),ka(n,e,t,i,s,a,2)):r===2&&jy(n,e,t,i,s,a):ka(Ki(n),e,t,i,s,a,1);break}}}function qy(n){let e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;let s=e.x,a=t.x,r=i.x,o=e.y,c=t.y,l=i.y,h=s<a?s<r?s:r:a<r?a:r,d=o<c?o<l?o:l:c<l?c:l,p=s>a?s>r?s:r:a>r?a:r,m=o>c?o>l?o:l:c>l?c:l,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=m&&Cs(s,o,a,c,r,l,f.x,f.y)&&Ct(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Yy(n,e,t,i){let s=n.prev,a=n,r=n.next;if(Ct(s,a,r)>=0)return!1;let o=s.x,c=a.x,l=r.x,h=s.y,d=a.y,p=r.y,m=o<c?o<l?o:l:c<l?c:l,f=h<d?h<p?h:p:d<p?d:p,v=o>c?o>l?o:l:c>l?c:l,g=h>d?h>p?h:p:d>p?d:p,u=Kl(m,f,e,t,i),y=Kl(v,g,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=u&&x&&x.z<=y;){if(_.x>=m&&_.x<=v&&_.y>=f&&_.y<=g&&_!==s&&_!==r&&Cs(o,h,c,d,l,p,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=m&&x.x<=v&&x.y>=f&&x.y<=g&&x!==s&&x!==r&&Cs(o,h,c,d,l,p,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=u;){if(_.x>=m&&_.x<=v&&_.y>=f&&_.y<=g&&_!==s&&_!==r&&Cs(o,h,c,d,l,p,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=m&&x.x<=v&&x.y>=f&&x.y<=g&&x!==s&&x!==r&&Cs(o,h,c,d,l,p,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zy(n,e,t){let i=n;do{let s=i.prev,a=i.next.next;!Io(s,a)&&Jh(s,i,i.next,a)&&Ba(s,a)&&Ba(a,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Ga(i),Ga(i.next),i=n=a),i=i.next}while(i!==n);return Ki(i)}function jy(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&a_(r,o)){let c=Kh(r,o);r=Ki(r,r.next),c=Ki(c,c.next),ka(r,e,t,i,s,a,0),ka(c,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Jy(n,e,t,i){let s=[],a,r,o,c,l;for(a=0,r=e.length;a<r;a++)o=e[a]*i,c=a<r-1?e[a+1]*i:n.length,l=jh(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(s_(l));for(s.sort(Ky),a=0;a<s.length;a++)t=Qy(s[a],t);return t}function Ky(n,e){return n.x-e.x}function Qy(n,e){let t=e_(n,e);if(!t)return e;let i=Kh(t,n);return Ki(i,i.next),Ki(t,t.next)}function e_(n,e){let t=e,i=-1/0,s,a=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=a&&p>i&&(i=p,s=t.x<t.next.x?t:t.next,p===a))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;t=s;do a>=t.x&&t.x>=c&&a!==t.x&&Cs(r<l?a:i,r,c,l,r<l?i:a,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(a-t.x),Ba(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&t_(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function t_(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function n_(n,e,t,i){let s=n;do s.z===0&&(s.z=Kl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,i_(s)}function i_(n){let e,t,i,s,a,r,o,c,l=1;do{for(t=n,n=null,a=null,r=0;t;){for(r++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;t=i}a.nextZ=null,l*=2}while(r>1);return n}function Kl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function s_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cs(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function a_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!r_(n,e)&&(Ba(n,e)&&Ba(e,n)&&o_(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||Io(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Io(n,e){return n.x===e.x&&n.y===e.y}function Jh(n,e,t,i){let s=Vr(Ct(n,e,t)),a=Vr(Ct(n,e,i)),r=Vr(Ct(t,i,n)),o=Vr(Ct(t,i,e));return!!(s!==a&&r!==o||s===0&&Gr(n,t,e)||a===0&&Gr(n,i,e)||r===0&&Gr(t,n,i)||o===0&&Gr(t,e,i))}function Gr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Vr(n){return n>0?1:n<0?-1:0}function r_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ba(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function o_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Kh(n,e){let t=new Ql(n.i,n.x,n.y),i=new Ql(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Eh(n,e,t,i){let s=new Ql(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ga(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c_(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}var Ci=class n{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];Sh(e),wh(i,e);let r=e.length;t.forEach(Sh);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,wh(i,t[c]);let o=$y.triangulate(i,s);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Sh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function wh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gn=class n extends bt{constructor(e=new Qt([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];r(l)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(a,2)),this.computeVertexNormals();function r(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:l_,_,x=!1,R,E,w,S;u&&(_=u.getSpacedPoints(h),x=!0,p=!1,R=u.computeFrenetFrames(h,!1),E=new I,w=new I,S=new I),p||(g=0,m=0,f=0,v=0);let M=o.extractPoints(l),b=M.shape,P=M.holes;if(!Ci.isClockWise(b)){b=b.reverse();for(let ie=0,N=P.length;ie<N;ie++){let A=P[ie];Ci.isClockWise(A)&&(P[ie]=A.reverse())}}let z=Ci.triangulateShape(b,P),D=b;for(let ie=0,N=P.length;ie<N;ie++){let A=P[ie];b=b.concat(A)}function k(ie,N,A){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(N,A)}let F=b.length,V=z.length;function O(ie,N,A){let ee,q,he,re=ie.x-N.x,Te=ie.y-N.y,be=A.x-ie.x,L=A.y-ie.y,T=re*re+Te*Te,$=re*L-Te*be;if(Math.abs($)>Number.EPSILON){let W=Math.sqrt(T),Y=Math.sqrt(be*be+L*L),Z=N.x-Te/W,oe=N.y+re/W,ae=A.x-L/Y,ve=A.y+be/Y,ke=((ae-Z)*L-(ve-oe)*be)/(re*L-Te*be);ee=Z+re*ke-ie.x,q=oe+Te*ke-ie.y;let pe=ee*ee+q*q;if(pe<=2)return new ce(ee,q);he=Math.sqrt(pe/2)}else{let W=!1;re>Number.EPSILON?be>Number.EPSILON&&(W=!0):re<-Number.EPSILON?be<-Number.EPSILON&&(W=!0):Math.sign(Te)===Math.sign(L)&&(W=!0),W?(ee=-Te,q=re,he=Math.sqrt(T)):(ee=re,q=Te,he=Math.sqrt(T/2))}return new ce(ee/he,q/he)}let j=[];for(let ie=0,N=D.length,A=N-1,ee=ie+1;ie<N;ie++,A++,ee++)A===N&&(A=0),ee===N&&(ee=0),j[ie]=O(D[ie],D[A],D[ee]);let ne=[],ue,ye=j.concat();for(let ie=0,N=P.length;ie<N;ie++){let A=P[ie];ue=[];for(let ee=0,q=A.length,he=q-1,re=ee+1;ee<q;ee++,he++,re++)he===q&&(he=0),re===q&&(re=0),ue[ee]=O(A[ee],A[he],A[re]);ne.push(ue),ye=ye.concat(ue)}for(let ie=0;ie<g;ie++){let N=ie/g,A=m*Math.cos(N*Math.PI/2),ee=f*Math.sin(N*Math.PI/2)+v;for(let q=0,he=D.length;q<he;q++){let re=k(D[q],j[q],ee);me(re.x,re.y,-A)}for(let q=0,he=P.length;q<he;q++){let re=P[q];ue=ne[q];for(let Te=0,be=re.length;Te<be;Te++){let L=k(re[Te],ue[Te],ee);me(L.x,L.y,-A)}}}let Se=f+v;for(let ie=0;ie<F;ie++){let N=p?k(b[ie],ye[ie],Se):b[ie];x?(w.copy(R.normals[0]).multiplyScalar(N.x),E.copy(R.binormals[0]).multiplyScalar(N.y),S.copy(_[0]).add(w).add(E),me(S.x,S.y,S.z)):me(N.x,N.y,0)}for(let ie=1;ie<=h;ie++)for(let N=0;N<F;N++){let A=p?k(b[N],ye[N],Se):b[N];x?(w.copy(R.normals[ie]).multiplyScalar(A.x),E.copy(R.binormals[ie]).multiplyScalar(A.y),S.copy(_[ie]).add(w).add(E),me(S.x,S.y,S.z)):me(A.x,A.y,d/h*ie)}for(let ie=g-1;ie>=0;ie--){let N=ie/g,A=m*Math.cos(N*Math.PI/2),ee=f*Math.sin(N*Math.PI/2)+v;for(let q=0,he=D.length;q<he;q++){let re=k(D[q],j[q],ee);me(re.x,re.y,d+A)}for(let q=0,he=P.length;q<he;q++){let re=P[q];ue=ne[q];for(let Te=0,be=re.length;Te<be;Te++){let L=k(re[Te],ue[Te],ee);x?me(L.x,L.y+_[h-1].y,_[h-1].x+A):me(L.x,L.y,d+A)}}}X(),de();function X(){let ie=s.length/3;if(p){let N=0,A=F*N;for(let ee=0;ee<V;ee++){let q=z[ee];fe(q[2]+A,q[1]+A,q[0]+A)}N=h+g*2,A=F*N;for(let ee=0;ee<V;ee++){let q=z[ee];fe(q[0]+A,q[1]+A,q[2]+A)}}else{for(let N=0;N<V;N++){let A=z[N];fe(A[2],A[1],A[0])}for(let N=0;N<V;N++){let A=z[N];fe(A[0]+F*h,A[1]+F*h,A[2]+F*h)}}i.addGroup(ie,s.length/3-ie,0)}function de(){let ie=s.length/3,N=0;Pe(D,N),N+=D.length;for(let A=0,ee=P.length;A<ee;A++){let q=P[A];Pe(q,N),N+=q.length}i.addGroup(ie,s.length/3-ie,1)}function Pe(ie,N){let A=ie.length;for(;--A>=0;){let ee=A,q=A-1;q<0&&(q=ie.length-1);for(let he=0,re=h+g*2;he<re;he++){let Te=F*he,be=F*(he+1),L=N+ee+Te,T=N+q+Te,$=N+q+be,W=N+ee+be;ge(L,T,$,W)}}}function me(ie,N,A){c.push(ie),c.push(N),c.push(A)}function fe(ie,N,A){Ae(ie),Ae(N),Ae(A);let ee=s.length/3,q=y.generateTopUV(i,s,ee-3,ee-2,ee-1);Ge(q[0]),Ge(q[1]),Ge(q[2])}function ge(ie,N,A,ee){Ae(ie),Ae(N),Ae(ee),Ae(N),Ae(A),Ae(ee);let q=s.length/3,he=y.generateSideWallUV(i,s,q-6,q-3,q-2,q-1);Ge(he[0]),Ge(he[1]),Ge(he[3]),Ge(he[1]),Ge(he[2]),Ge(he[3])}function Ae(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Ge(ie){a.push(ie.x),a.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return u_(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yo[s.type]().fromJSON(s)),new n(i,e.options)}},l_={generateTopUV:function(n,e,t,i,s){let a=e[t*3],r=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ce(a,r),new ce(o,c),new ce(l,h)]},generateSideWallUV:function(n,e,t,i,s,a){let r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],p=e[s*3],m=e[s*3+1],f=e[s*3+2],v=e[a*3],g=e[a*3+1],u=e[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new ce(r,1-c),new ce(l,1-d),new ce(p,1-f),new ce(v,1-u)]:[new ce(o,1-c),new ce(h,1-d),new ce(m,1-f),new ce(g,1-u)]}};function u_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Va=class n extends _o{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Wa=class n extends bt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,p=(t-e)/s,m=new I,f=new ce;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let u=a+g/i*r;m.x=d*Math.cos(u),m.y=d*Math.sin(u),c.push(m.x,m.y,m.z),l.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let v=0;v<s;v++){let g=v*(i+1);for(let u=0;u<i;u++){let y=u+g,_=y,x=y+i+1,R=y+i+2,E=y+1;o.push(_,x,E),o.push(x,R,E)}}this.setIndex(o),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},qs=class n extends bt{constructor(e=new Qt([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],a=[],r=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(r,2));function l(h){let d=s.length/3,p=h.extractPoints(t),m=p.shape,f=p.holes;Ci.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,u=f.length;g<u;g++){let y=f[g];Ci.isClockWise(y)===!0&&(f[g]=y.reverse())}let v=Ci.triangulateShape(m,f);for(let g=0,u=f.length;g<u;g++){let y=f[g];m=m.concat(y)}for(let g=0,u=m.length;g<u;g++){let y=m[g];s.push(y.x,y.y,0),a.push(0,0,1),r.push(y.x,y.y)}for(let g=0,u=v.length;g<u;g++){let y=v[g],_=y[0]+d,x=y[1]+d,R=y[2]+d;i.push(_,x,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function d_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ft=class n extends bt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+o,Math.PI),l=0,h=[],d=new I,p=new I,m=[],f=[],v=[],g=[];for(let u=0;u<=i;u++){let y=[],_=u/i,x=0;u===0&&r===0?x=.5/t:u===i&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let E=R/t;d.x=-e*Math.cos(s+E*a)*Math.sin(r+_*o),d.y=e*Math.cos(r+_*o),d.z=e*Math.sin(s+E*a)*Math.sin(r+_*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(E+x,1-_),y.push(l++)}h.push(y)}for(let u=0;u<i;u++)for(let y=0;y<t;y++){let _=h[u][y+1],x=h[u][y],R=h[u+1][y],E=h[u+1][y+1];(u!==0||r>0)&&m.push(_,x,E),(u!==i-1||c<Math.PI)&&m.push(x,R,E)}this.setIndex(m),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class n extends bt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);let r=[],o=[],c=[],l=[],h=new I,d=new I,p=new I;for(let m=0;m<=i;m++)for(let f=0;f<=s;f++){let v=f/s*a,g=m/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let f=1;f<=s;f++){let v=(s+1)*m+f-1,g=(s+1)*(m-1)+f-1,u=(s+1)*(m-1)+f,y=(s+1)*m+f;r.push(v,g,y),r.push(g,u,y)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ys=class n extends bt{constructor(e=new Xs(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};let r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new I,c=new I,l=new ce,h=new I,d=[],p=[],m=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(m,2));function v(){for(let _=0;_<t;_++)g(_);g(a===!1?t:0),y(),u()}function g(_){h=e.getPointAt(_/t,h);let x=r.normals[_],R=r.binormals[_];for(let E=0;E<=s;E++){let w=E/s*Math.PI*2,S=Math.sin(w),M=-Math.cos(w);c.x=M*x.x+S*R.x,c.y=M*x.y+S*R.y,c.z=M*x.z+S*R.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function u(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let R=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),w=(s+1)*_+x,S=(s+1)*(_-1)+x;f.push(R,E,S),f.push(E,w,S)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mo=class extends Un{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var st=class extends Un{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends st{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Eo=class extends Un{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Wr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function h_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case xd:a=e,o=2*t-i;break;case yd:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xd:r=e,c=2*i-t;break;case yd:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(i-t)/(s-t),v=f*f,g=v*f,u=-p*g+2*p*v-p*f,y=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*f+1,_=(-1-m)*g+(1.5+m)*v+.5*f,x=m*g-m*v;for(let R=0;R!==o;++R)a[R]=u*r[h+R]+y*r[l+R]+_*r[c+R]+x*r[d+R];return a}},tu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let p=0;p!==o;++p)a[p]=r[l+p]*d+r[c+p]*h;return a}},nu=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Ll:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&h_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,a=e.length-1,r=1;for(let o=1;o<a;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,p=d-i,m=d+i;for(let f=0;f!==i;++f){let v=t[d+f];if(v!==t[p+f]||v!==t[m+f]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let d=o*i,p=r*i;for(let m=0;m!==i;++m)t[p+m]=t[d+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ll;var Qi=class extends Nn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=jr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends Nn{};iu.prototype.ValueTypeName="color";var su=class extends Nn{};su.prototype.ValueTypeName="number";var au=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Kt.slerpFlat(a,0,r,l-o,r,l,c);return a}},So=class extends Nn{InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Nn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=jr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Nn{};ru.prototype.ValueTypeName="vector";var ou=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let m=l[d],f=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},p_=new ou,cu=class{constructor(e){this.manager=e!==void 0?e:p_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wo=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xc=new tt,Th=new I,Ah=new I,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lu=class extends Xa{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$a=class extends js{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rh=new tt,_a=new I,$c=new I,uu=class extends Xa{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),i.position.copy(_a),$c.copy(i.position),$c.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt($c),i.updateMatrixWorld(),s.makeTranslation(-_a.x,-_a.y,-_a.z),Rh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}},Vn=class extends js{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},du=class extends Xa{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new du}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wu="\\[\\]\\.:\\/",f_=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",m_="[^"+wu.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",Tu),v_=/(WCOD+)?/.source.replace("WCOD",m_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),__=new RegExp("^"+g_+v_+x_+y_+"$"),b_=["material","materials","bones","map"],hu=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f_,"")}static parseTrackName(e){let t=__.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);b_.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=hu;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var Ya=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var To=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pu);var Do=class extends Pt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ce(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}},Qs=new I,Qh=new tt,ep=new tt,tp=new I,np=new I,Uo=class{constructor(e={}){let t=this,i,s,a,r,o={objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:i,height:s}},this.render=function(f,v){f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Qh.copy(v.matrixWorldInverse),ep.multiplyMatrices(v.projectionMatrix,Qh),h(f,f,v),m(f)},this.setSize=function(f,v){i=f,s=v,a=i/2,r=s/2,c.style.width=f+"px",c.style.height=v+"px"};function l(f){f.isCSS2DObject&&(f.element.style.display="none");for(let v=0,g=f.children.length;v<g;v++)l(f.children[v])}function h(f,v,g){if(f.visible===!1){l(f);return}if(f.isCSS2DObject){Qs.setFromMatrixPosition(f.matrixWorld),Qs.applyMatrix4(ep);let u=Qs.z>=-1&&Qs.z<=1&&f.layers.test(g.layers)===!0,y=f.element;y.style.display=u===!0?"":"none",u===!0&&(f.onBeforeRender(t,v,g),y.style.transform="translate("+-100*f.center.x+"%,"+-100*f.center.y+"%)translate("+(Qs.x*a+a)+"px,"+(-Qs.y*r+r)+"px)",y.parentNode!==c&&c.appendChild(y),f.onAfterRender(t,v,g));let _={distanceToCameraSquared:d(g,f)};o.objects.set(f,_)}for(let u=0,y=f.children.length;u<y;u++)h(f.children[u],v,g)}function d(f,v){return tp.setFromMatrixPosition(f.matrixWorld),np.setFromMatrixPosition(v.matrixWorld),tp.distanceToSquared(np)}function p(f){let v=[];return f.traverseVisible(function(g){g.isCSS2DObject&&v.push(g)}),v}function m(f){let v=p(f).sort(function(u,y){if(u.renderOrder!==y.renderOrder)return y.renderOrder-u.renderOrder;let _=o.objects.get(u).distanceToCameraSquared,x=o.objects.get(y).distanceToCameraSquared;return _-x}),g=v.length;for(let u=0,y=v.length;u<y;u++)v[u].element.style.zIndex=g-u}}};var ip=new I,M_=new Kt,sp=new I,No=class extends Pt{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var Wn=new tt,E_=new tt,zo=class{constructor(e={}){let t=this,i,s,a,r,o={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:i,height:s}},this.render=function(g,u){let y=u.projectionMatrix.elements[5]*r;u.view&&u.view.enabled?(l.style.transform=`translate( ${-u.view.offsetX*(i/u.view.width)}px, ${-u.view.offsetY*(s/u.view.height)}px )`,l.style.transform+=`scale( ${u.view.fullWidth/u.view.width}, ${u.view.fullHeight/u.view.height} )`):l.style.transform="",g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),u.parent===null&&u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld();let _,x;u.isOrthographicCamera&&(_=-(u.right+u.left)/2,x=(u.top+u.bottom)/2);let R=u.view&&u.view.enabled?u.view.height/u.view.fullHeight:1,E=u.isOrthographicCamera?`scale( ${R} )scale(`+y+")translate("+d(_)+"px,"+d(x)+"px)"+p(u.matrixWorldInverse):`scale( ${R} )translateZ(`+y+"px)"+p(u.matrixWorldInverse),S=(u.isPerspectiveCamera?"perspective("+y+"px) ":"")+E+"translate("+a+"px,"+r+"px)";o.camera.style!==S&&(h.style.transform=S,o.camera.style=S),v(g,g,u,E)},this.setSize=function(g,u){i=g,s=u,a=i/2,r=s/2,c.style.width=g+"px",c.style.height=u+"px",l.style.width=g+"px",l.style.height=u+"px",h.style.width=g+"px",h.style.height=u+"px"};function d(g){return Math.abs(g)<1e-10?0:g}function p(g){let u=g.elements;return"matrix3d("+d(u[0])+","+d(-u[1])+","+d(u[2])+","+d(u[3])+","+d(u[4])+","+d(-u[5])+","+d(u[6])+","+d(u[7])+","+d(u[8])+","+d(-u[9])+","+d(u[10])+","+d(u[11])+","+d(u[12])+","+d(-u[13])+","+d(u[14])+","+d(u[15])+")"}function m(g){let u=g.elements;return"translate(-50%,-50%)"+("matrix3d("+d(u[0])+","+d(u[1])+","+d(u[2])+","+d(u[3])+","+d(-u[4])+","+d(-u[5])+","+d(-u[6])+","+d(-u[7])+","+d(u[8])+","+d(u[9])+","+d(u[10])+","+d(u[11])+","+d(u[12])+","+d(u[13])+","+d(u[14])+","+d(u[15])+")")}function f(g){g.isCSS3DObject&&(g.element.style.display="none");for(let u=0,y=g.children.length;u<y;u++)f(g.children[u])}function v(g,u,y,_){if(g.visible===!1){f(g);return}if(g.isCSS3DObject){let x=g.layers.test(y.layers)===!0,R=g.element;if(R.style.display=x===!0?"":"none",x===!0){g.onBeforeRender(t,u,y);let E;g.isCSS3DSprite?(Wn.copy(y.matrixWorldInverse),Wn.transpose(),g.rotation2D!==0&&Wn.multiply(E_.makeRotationZ(g.rotation2D)),g.matrixWorld.decompose(ip,M_,sp),Wn.setPosition(ip),Wn.scale(sp),Wn.elements[3]=0,Wn.elements[7]=0,Wn.elements[11]=0,Wn.elements[15]=1,E=m(Wn)):E=m(g.matrixWorld);let w=o.objects.get(g);if(w===void 0||w.style!==E){R.style.transform=E;let S={style:E};o.objects.set(g,S)}R.parentNode!==h&&h.appendChild(R),g.onAfterRender(t,u,y)}}for(let x=0,R=g.children.length;x<R;x++)v(g.children[x],u,y,_)}}};var ea={start:{info:"Conceptul de <i>affordance</i> (posibilitate de ac\u021Biune perceput\u0103) a fost popularizat \xEEn designul de interfe\u021Be de c\u0103tre Don Norman \xEEn cartea <i>The Design of Everyday Things</i> (1988, publicat\u0103 ini\u021Bial sub titlul <i>The Psychology of Everyday Things</i>), prelu\xE2nd termenul introdus de psihologul James J. Gibson \xEEn 1977. Norman arat\u0103 c\u0103 o interfa\u021B\u0103 eficient\u0103 comunic\u0103 intuitiv modul de utilizare prin indicii vizuale clare (numite ulterior <i>signifiers</i>), reduc\xE2nd sarcina cognitiv\u0103 a utilizatorului (Sursa: Don Norman, 1988 / edi\u021Bia revizuit\u0103 2013).",simplu:"O interfa\u021B\u0103 bun\u0103 func\u021Bioneaz\u0103 ca m\xE2nerul unei u\u0219i care \xEE\u021Bi arat\u0103 din prima dac\u0103 trebuie s\u0103 tragi sau s\u0103 \xEEmpingi, f\u0103r\u0103 s\u0103 te opre\u0219ti s\u0103 te g\xE2nde\u0219ti. De exemplu, pe telefon, un buton care are o u\u0219oar\u0103 umbr\u0103 sau un contur clar \xEE\u021Bi transmite imediat c\u0103 poate fi ap\u0103sat, pe c\xE2nd un text simplu pare doar informa\u021Bie. C\xE2nd aplica\u021Bia este bine g\xE2ndit\u0103, te concentrezi pe ce vrei s\u0103 faci, nu pe cum s\u0103 o folose\u0219ti.",stiai:"Primul titlu al celebrei c\u0103r\u021Bi a lui Don Norman din 1988 a fost <i>The Psychology of Everyday Things</i>.",q:"Care este diferen\u021Ba dintre <i>affordance</i> \u0219i <i>signifier</i> \xEEn teoria lui Don Norman?",a:"<i>Affordance</i> reprezint\u0103 rela\u021Bia dintre propriet\u0103\u021Bile unui obiect \u0219i capacit\u0103\u021Bile utilizatorului (ce ac\u021Biuni sunt posibile), \xEEn timp ce <i>signifier</i> este indiciul vizual sau sonor care comunic\u0103 efectiv unde \u0219i cum trebuie realizat\u0103 acea ac\u021Biune."},fitts:{info:"Formulat\u0103 de psihologul Paul Fitts \xEEn 1954, legea demonstreaz\u0103 matematic c\u0103 timpul necesar pentru a atinge o \u021Bint\u0103 depinde de raportul dintre distan\u021Ba p\xE2n\u0103 la \u021Bint\u0103 \u0219i dimensiunea acesteia: MT = a + b \xB7 log\u2082(2D / W). Pe baza acestui principiu, ghidurile moderne de design recomand\u0103 dimensiuni minime generose pentru zonele tactile, respectiv 44 \xD7 44 px \xEEn iOS (Apple Human Interface Guidelines) \u0219i 48 \xD7 48 dp \xEEn Android (Google Material Design) (Sursa: Paul Fitts, <i>Journal of Experimental Psychology</i>, 1954; Apple \u0219i Google Design Guidelines).",simplu:"Cu c\xE2t un buton este mai mare \u0219i mai aproape de degetul t\u0103u, cu at\xE2t \xEEl ape\u0219i mai repede \u0219i cu mai pu\u021Bine gre\u0219eli. De aceea, pe telefon, butonul de \u201ETrimite\u201D mesajul sau cel de \u201EAdaug\u0103 \xEEn co\u0219\u201D dintr-un magazin online este lat \u0219i plasat \xEEn partea de jos a ecranului, exact unde ajunge u\u0219or degetul mare. \xCEn schimb, butonul minuscul de \u201EX\u201D al unei reclame este greu de nimerit tocmai pentru c\u0103 \xEEncalc\u0103 aceast\u0103 regul\u0103.",stiai:"Pe un monitor desktop, col\u021Burile \u0219i marginile ecranului au teoretic l\u0103\u021Bime infinit\u0103 deoarece cursorul se opre\u0219te automat \xEEn ele.",q:"De ce se aplic\u0103 mai strict Legea lui Fitts pe ecranele tactile dec\xE2t pe desktop?",a:"Degetul uman are o suprafa\u021B\u0103 de contact mult mai mare \u0219i mai pu\u021Bin precis\u0103 dec\xE2t cursorul unui mouse, ceea ce cre\u0219te riscul de atingeri accidentale dac\u0103 \u021Bintele sunt mici sau prea apropiate."},hick:{info:"Formulat\u0103 de psihologii William Edmund Hick (1952) \u0219i Ray Hyman (1953), Legea Hick-Hyman stabile\u0219te c\u0103 timpul de reac\u021Bie pentru luarea unei decizii cre\u0219te logaritmic odat\u0103 cu num\u0103rul de op\u021Biuni disponibile: RT = a + b \xB7 log\u2082(n + 1). \xCEn designul de interfe\u021Be, aceast\u0103 lege justific\u0103 limitarea elementelor vizibile simultan \u0219i organizarea lor \xEEn categorii logice pentru a preveni paralizia decizional\u0103 (Sursa: W. E. Hick, 1952; R. Hyman, 1953).",simplu:"Cu c\xE2t ai mai multe butoane sau produse \xEEn fa\u021B\u0103 \xEEn acela\u0219i timp, cu at\xE2t \xEE\u021Bi ia mai mult s\u0103 alegi unul \u0219i cre\u0219te \u0219ansa s\u0103 renun\u021Bi. De exemplu, pe Netflix sau \xEEntr-un magazin online, produsele nu sunt aruncate \xEEntr-o singur\u0103 list\u0103 uria\u0219\u0103, ci sunt \xEEmp\u0103r\u021Bite pe categorii clare precum \u201ERecomandate\u201D, \u201EPopulare\u201D sau filtre dup\u0103 pre\u021B. Astfel, creierul t\u0103u ia c\xE2teva decizii mici \u0219i rapide \xEEn loc de una singur\u0103 cople\u0219itoare.",stiai:"Cre\u0219terea logaritmic\u0103 \xEEnseamn\u0103 c\u0103 dublarea num\u0103rului de op\u021Biuni nu dubleaz\u0103 timpul de decizie, dar \xEEncetine\u0219te constant utilizatorul.",q:"\xCEn ce situa\u021Bie nu se mai aplic\u0103 Legea lui Hick \xEEntr-o list\u0103 cu foarte multe elemente?",a:"Legea nu se mai aplic\u0103 la fel atunci c\xE2nd lista este ordonat\u0103 predictibil (alfabetic sau cronologic), deoarece utilizatorul nu mai evalueaz\u0103 fiecare op\u021Biune individual, ci caut\u0103 direct dup\u0103 o regul\u0103 cunoscut\u0103."},fpattern:{info:"Un studiu de <i>eye-tracking</i> realizat de Jakob Nielsen \u0219i echipa Nielsen Norman Group \xEEn 2006 pe 232 de utilizatori care au analizat mii de pagini web a ar\u0103tat c\u0103 oamenii nu citesc textul cuv\xE2nt cu cuv\xE2nt, ci \xEEl scaneaz\u0103 \xEEntr-un tipar asem\u0103n\u0103tor literei \u201EF\u201D. Utilizatorii efectueaz\u0103 dou\u0103 mi\u0219c\u0103ri orizontale \xEEn partea superioar\u0103 a paginii, urmate de o scanare vertical\u0103 pe marginea st\xE2ng\u0103, citind \xEEn medie doar aproximativ 20\u201328% din cuvintele unei pagini (Sursa: Jakob Nielsen, Nielsen Norman Group, 2006).",simplu:"C\xE2nd deschizi un articol sau o pagin\u0103 de rezultate pe Google, ochii t\u0103i citesc atent primul r\xE2nd, apoi coboar\u0103 pu\u021Bin \u0219i mai citesc un r\xE2nd mai scurt, iar apoi alunec\u0103 repede \xEEn jos doar pe marginea din st\xE2nga. De aceea, site-urile de \u0219tiri \u0219i blogurile pun cele mai importante cuvinte chiar la \xEEnceputul titlurilor \u0219i folosesc subtitluri sau liste cu puncte \xEEn st\xE2nga. Dac\u0103 o informa\u021Bie important\u0103 este ascuns\u0103 la finalul unui paragraf lung din dreapta, aproape nimeni nu o va observa.",stiai:"\xCEn limbile scrise de la dreapta la st\xE2nga, precum araba sau ebraica, tiparul de scanare este inversat \xEEn oglind\u0103.",q:"Tiparul \xEEn F este singurul mod \xEEn care utilizatorii scaneaz\u0103 paginile web?",a:"Nu; studiile ulterioare ale Nielsen Norman Group au identificat \u0219i alte tipare, precum scanarea \xEEn \u201EZ\u201D (pentru pagini aerisite, orientate spre conversie) sau scanarea pe puncte (<i>spotted pattern</i>), atunci c\xE2nd utilizatorul caut\u0103 un cuv\xE2nt-cheie sau un pre\u021B specific."},dark:{info:"Termenul <i>dark patterns</i> (redenumit ulterior <i>deceptive patterns</i>) a fost introdus \xEEn 2010 de designerul UX Harry Brignull pentru a descrie tehnici de design inten\u021Bionat manipulative care determin\u0103 utilizatorii s\u0103 ia decizii \xEEmpotriva propriului interes. Printre cele mai frecvente exemple se num\u0103r\u0103 bannerele de cookie-uri \xEEn care butonul \u201EAccept\u0103 tot\u201D este mare \u0219i colorat, iar \u201ERefuz\u0103\u201D este ascuns \xEEn submeniuri, precum \u0219i abonamentele de tip <i>roach motel</i> (u\u0219or de activat online, dar foarte greu de anulat) (Sursa: Harry Brignull, 2010; Regulamentul UE Digital Services Act, 2022/2024).",simplu:"Un <i>dark pattern</i> este o capcan\u0103 vizual\u0103 pus\u0103 inten\u021Bionat \xEEntr-o aplica\u021Bie sau pe un site ca s\u0103 dai click din gre\u0219eal\u0103 pe ce vrea compania, nu pe ce vrei tu. De exemplu, c\xE2nd intri pe un site de \u0219tiri, butonul verde aprins scrie \u201EAccept\u201D, iar op\u021Biunea de refuz este un text mic \u0219i gri ascuns \xEEn col\u021B, astfel \xEEnc\xE2t ape\u0219i din reflex pe acceptare. La fel se \xEEnt\xE2mpl\u0103 c\xE2nd \xEE\u021Bi faci un abonament cu un singur click, dar ca s\u0103 \xEEl anulezi trebuie s\u0103 treci prin cinci pagini de confirmare.",stiai:"Uniunea European\u0103 a interzis explicit multe <i>dark patterns</i> prin Digital Services Act, regulament aplicabil integral din 2024.",q:"Care este diferen\u021Ba dintre designul persuasiv etic \u0219i un <i>dark pattern</i>?",a:"Designul persuasiv ajut\u0103 utilizatorul s\u0103 \xEE\u0219i ating\u0103 propriul obiectiv (de exemplu, mementouri pentru economisire), \xEEn timp ce un <i>dark pattern</i> exploateaz\u0103 automatismele cognitive pentru a ob\u021Bine un beneficiu comercial \xEEn detrimentul autonomiei utilizatorului."},feed:{info:"Tehnica de <i>infinite scroll</i> (derulare infinit\u0103) a fost inventat\u0103 \xEEn 2006 de designerul Aza Raskin pentru a elimina nevoia de a ap\u0103sa pe butonul \u201EPagina urm\u0103toare\u201D. Din punct de vedere psihologic, mecanismul func\u021Bioneaz\u0103 pe baza recompensei variabile (descris\u0103 de psihologul B. F. Skinner \xEEn anii 1950), \xEEn care utilizatorul nu \u0219tie dac\u0103 urm\u0103torul element din flux va fi banal sau extrem de captivant, men\u021Bin\xE2nd astfel un nivel ridicat de anticipare (Sursa: Aza Raskin, 2006; B. F. Skinner, 1953).",simplu:"Scroll-ul infinit transform\u0103 feed-ul de pe telefon \xEEntr-un aparat de tip slot-machine: tragi cu degetul \xEEn jos f\u0103r\u0103 s\u0103 \u0219tii ce urmeaz\u0103 \u0219i prime\u0219ti mereu con\u021Binut nou f\u0103r\u0103 nicio pauz\u0103. \xCEntr-o carte, sf\xE2r\u0219itul paginii sau al capitolului \xEE\u021Bi d\u0103 un moment natural \xEEn care te \xEEntrebi dac\u0103 mai cite\u0219ti sau te opre\u0219ti. Pe TikTok, Instagram sau YouTube Shorts, lipsa unui punct de oprire te face s\u0103 pierzi no\u021Biunea timpului \u0219i s\u0103 mai derulezi \u201E\xEEnc\u0103 un minut\u201D.",stiai:"Inventatorul Aza Raskin \u0219i-a cerut ulterior public scuze, spun\xE2nd c\u0103 inova\u021Bia sa irose\u0219te zilnic un timp uria\u0219 din via\u021Ba oamenilor (BBC, 2018).",q:"\xCEn ce contexte este totu\u0219i recomandat scroll-ul infinit fa\u021B\u0103 de paginarea clasic\u0103?",a:"Este potrivit pentru explorarea relaxat\u0103 de con\u021Binut vizual omogen (re\u021Bele sociale, galerii foto), dar este contraindicat \xEEn magazinele online sau c\u0103ut\u0103rile orientate spre scop, unde utilizatorul trebuie s\u0103 compare \u0219i s\u0103 reg\u0103seasc\u0103 u\u0219or un element."},ab:{info:"Testarea A/B este o metod\u0103 experimental\u0103 controlat\u0103 prin care dou\u0103 versiuni ale unei interfe\u021Be (A \u0219i B) sunt afi\u0219ate aleatoriu unor segmente de utilizatori pentru a m\u0103sura care genereaz\u0103 o rat\u0103 de conversie mai mare. Dou\u0103 cazuri celebre ilustreaz\u0103 impactul financiar al detaliilor: \xEEn 2009, Google a testat 41 de nuan\u021Be de albastru pentru linkurile din rezultate, ob\u021Bin\xE2nd, potrivit lui Dan Cobley (Google UK, 2014), aproximativ 200 de milioane de dolari \xEEn plus pe an, iar Jared Spool a documentat \xEEn 2009 \u201Ebutonul de 300 de milioane de dolari\u201D, unde \xEEnlocuirea butonului \u201E\xCEnregistrare\u201D cu \u201EContinu\u0103\u201D a crescut v\xE2nz\u0103rile unui retailer cu 45% (Sursa: Google / Douglas Bowman, 2009; Jared Spool, UIE, 2009).",simplu:"\xCEn loc s\u0103 ghiceasc\u0103 ce culoare sau ce text prefer\u0103 utilizatorii, designerii lanseaz\u0103 dou\u0103 versiuni ale aceleia\u0219i pagini \u0219i m\u0103soar\u0103 pe care apas\u0103 oamenii mai des. De exemplu, pe un site de comer\u021B online, dac\u0103 obligi clientul s\u0103 \xEE\u0219i fac\u0103 un cont \xEEnainte s\u0103 pl\u0103teasc\u0103, mul\u021Bi abandoneaz\u0103 co\u0219ul. C\xE2nd un magazin mare a schimbat butonul \u201E\xCEnregistrare\u201D cu \u201EContinu\u0103\u201D f\u0103r\u0103 cont obligatoriu, clien\u021Bii au finalizat comanda imediat, aduc\xE2nd sute de milioane de dolari \xEEn plus.",stiai:"Douglas Bowman, responsabilul de design vizual de la Google, a demisionat \xEEn 2009 tocmai din cauza obsesiei companiei pentru micro-teste de culoare.",q:"Care este principalul risc al baz\u0103rii exclusive pe testele A/B \xEEn designul de interfe\u021Be?",a:"Testele A/B optimizeaz\u0103 doar un indicator pe termen scurt (maxim local), f\u0103r\u0103 s\u0103 explice <i>de ce</i> se comport\u0103 utilizatorii \xEEntr-un anumit fel \u0219i put\xE2nd degrada pe termen lung coeren\u021Ba produsului."},fails:{info:"Erorile de arhitectur\u0103 informa\u021Bional\u0103 \u0219i ierarhie vizual\u0103 pot produce consecin\u021Be grave \xEEn lumea real\u0103: \xEEn ianuarie 2018, un operator din Hawaii a trimis o alert\u0103 fals\u0103 de rachet\u0103 balistic\u0103 deoarece op\u021Biunea real\u0103 \u0219i cea de test erau dou\u0103 linkuri text aproape identice \xEEntr-un meniu derulant. Anterior, \xEEn anul 2000, buletinul de vot \u201Efluture\u201D (<i>butterfly ballot</i>) din comitatul Palm Beach, Florida, a dus la aproximativ 19.000 de buletine anulate (perforate de dou\u0103 ori) \u0219i la circa 2.000 de voturi date din gre\u0219eal\u0103 lui Pat Buchanan, din cauza alinierii confuze dintre nume \u0219i perfora\u021Bii, iar la gala Oscar din 2017, tipografia gre\u0219it\u0103 de pe plic (numele actri\u021Bei mult mai mare dec\xE2t categoria) a provocat anun\u021Barea eronat\u0103 a c\xE2\u0219tig\u0103torului pentru Cel mai bun film (Sursa: FCC Report, 2018; Wand et al., <i>American Political Science Review</i>, 2001; PwC / Academy Awards, 2017).",simplu:"C\xE2nd dou\u0103 ac\u021Biuni complet diferite arat\u0103 aproape la fel \u0219i sunt puse una l\xE2ng\u0103 alta, omul va ap\u0103sa la un moment dat pe cea gre\u0219it\u0103, mai ales sub stres. Este ca atunci c\xE2nd \xEEntr-o aplica\u021Bie butonul de \u201E\u0218terge definitiv contul\u201D are aceea\u0219i culoare \u0219i dimensiune ca butonul de \u201ESalveaz\u0103 modific\u0103rile\u201D \u0219i nu te \xEEntreab\u0103 dac\u0103 e\u0219ti sigur. \xCEn toate cele trei cazuri celebre, nu oamenii au fost neaten\u021Bi, ci interfa\u021Ba a fost proiectat\u0103 astfel \xEEnc\xE2t s\u0103 induc\u0103 eroarea.",stiai:"Dup\u0103 incidentul din Hawaii din 2018, sistemul de alert\u0103 a fost modificat pentru a cere validarea a doi operatori.",q:"Ce principiu de design de interfe\u021Be a fost \xEEnc\u0103lcat \xEEn cazul alertei din Hawaii din 2018?",a:"A fost \xEEnc\u0103lcat principiul prevenirii erorilor (<i>error prevention</i>) pentru ac\u021Biuni critice ireversibile, care impune separarea vizual\u0103 clar\u0103 a comenzilor periculoase \u0219i introducerea unui pas de confirmare."},touch:{info:"Dup\u0103 coliziunea distrug\u0103torului USS John S. McCain din 2017 (soldat\u0103 cu moartea a 10 marinari), o anchet\u0103 a US Navy a identificat sistemele de control bazate exclusiv pe ecrane tactile drept un factor major al erorilor de operare, determin\xE2nd Marina SUA s\u0103 anun\u021Be \xEEn 2019 revenirea la manete \u0219i comenzi fizice pe distrug\u0103toare. \xCEn domeniul auto, organiza\u021Bia european\u0103 Euro NCAP a anun\u021Bat c\u0103, \xEEncep\xE2nd cu ianuarie 2026, autoturismele trebuie s\u0103 aib\u0103 butoane sau manete fizice pentru func\u021Bii esen\u021Biale (semnalizare, avarii, \u0219terg\u0103toare, claxon, apel SOS) pentru a ob\u021Bine punctajul maxim de 5 stele la siguran\u021B\u0103 (Sursa: USNI News / US Navy, 2019; Euro NCAP, 2024).",simplu:"Ecranele tactile arat\u0103 modern \u0219i sunt ieftin de produs pentru constructori, dar te oblig\u0103 s\u0103 \xEE\u021Bi iei ochii de la drum ca s\u0103 vezi unde ape\u0219i, pentru c\u0103 sticla este complet neted\u0103. Un buton fizic sau o roti\u021B\u0103 de volum are form\u0103, relief \u0219i un \u201Eclick\u201D pe care le sim\u021Bi cu degetele f\u0103r\u0103 s\u0103 prive\u0219ti. De aceea, at\xE2t marina militar\u0103, c\xE2t \u0219i testele de siguran\u021B\u0103 auto revin la butoane reale pentru comenzile critice.",stiai:"Un test suedez din 2022 (revista Vi Bil\xE4gare) a ar\u0103tat c\u0103 butoanele fizice se folosesc de p\xE2n\u0103 la patru ori mai repede dec\xE2t ecranele.",q:"Ce rol joac\u0103 feedback-ul haptic \xEEn preferin\u021Ba pentru comenzile fizice \xEEn medii critice?",a:"Feedback-ul tactil \u0219i kinestezic permite operatorului s\u0103 localizeze comanda prin memorie muscular\u0103 \u0219i s\u0103 primeasc\u0103 o confirmare instantanee a ap\u0103s\u0103rii f\u0103r\u0103 a-\u0219i deturna aten\u021Bia vizual\u0103."},access:{info:"Deficitul de percep\u021Bie a culorilor (daltonismul) afecteaz\u0103 aproximativ 8% dintre b\u0103rba\u021Bi \u0219i 0,5% dintre femei de origine nord-european\u0103, motiv pentru care informa\u021Bia nu trebuie transmis\u0103 exclusiv prin culoare. Standardul interna\u021Bional WCAG 2.1 (Web Content Accessibility Guidelines) impune un raport minim de contrast de 4,5:1 \xEEntre textul normal \u0219i fundal (nivelul AA), precum \u0219i furnizarea de text alternativ (<i>alt text</i>) pentru imagini, astfel \xEEnc\xE2t cititoarele de ecran s\u0103 le poat\u0103 descrie utilizatorilor nev\u0103z\u0103tori (Sursa: W3C WCAG 2.1, 2018; National Eye Institute).",simplu:"Dac\u0103 un formular marcheaz\u0103 un c\xE2mp gre\u0219it doar f\u0103c\xE2nd chenarul ro\u0219u, o persoan\u0103 care nu distinge ro\u0219ul de verde nu va \u0219ti ce a gre\u0219it, dar dac\u0103 adaugi \u0219i o pictogram\u0103 de avertizare plus un mesaj text, toat\u0103 lumea \xEEn\u021Belege. La fel, un text gri deschis pe fundal alb este greu de citit nu doar pentru cineva cu probleme de vedere, ci \u0219i pentru tine c\xE2nd stai cu telefonul \xEEn soare puternic. Accesibilitatea nu ajut\u0103 doar o minoritate, ci face interfa\u021Ba mai clar\u0103 pentru orice utilizator.",stiai:"Facebook folose\u0219te culoarea albastr\u0103 ca tem\u0103 principal\u0103 deoarece fondatorul Mark Zuckerberg are daltonism pentru ro\u0219u \u0219i verde.",q:"Ce diferen\u021B\u0103 exist\u0103 \xEEntre nivelul AA \u0219i nivelul AAA \xEEn standardul WCAG privind contrastul textului?",a:"Nivelul AA (standardul uzual obligatoriu \xEEn legisla\u021Bie) cere un raport de contrast de cel pu\u021Bin 4,5:1 pentru textul normal, \xEEn timp ce nivelul AAA (accesibilitate sporit\u0103) impune un raport de cel pu\u021Bin 7:1."},speed:{info:"Studiile clasice de timp de r\u0103spuns realizate de Robert Miller (1968) \u0219i popularizate de Jakob Nielsen (1993) stabilesc trei praguri psihologice: sub 0,1 secunde sistemul pare instantaneu, p\xE2n\u0103 la 1 secund\u0103 fluxul de g\xE2ndire r\u0103m\xE2ne ne\xEEntrerupt, iar peste 10 secunde aten\u021Bia utilizatorului se pierde. Pentru a \xEEmbun\u0103t\u0103\u021Bi viteza perceput\u0103 f\u0103r\u0103 a modifica viteza real\u0103 a serverului, aplica\u021Biile moderne folosesc <i>skeleton screens</i> (contururi gri care imit\u0103 structura paginii \xEEnainte de \xEEnc\u0103rcare, concept popularizat de Luke Wroblewski \xEEn 2013) \u0219i <i>optimistic UI</i> (afi\u0219area imediat\u0103 a ac\u021Biunii, precum inimioara de <i>like</i>, \xEEnainte de confirmarea serverului) (Sursa: Robert B. Miller, 1968; Jakob Nielsen, 1993; Luke Wroblewski, 2013).",simplu:"Chiar dac\u0103 internetul dureaz\u0103 o secund\u0103 p\xE2n\u0103 trimite informa\u021Bia, aplica\u021Bia te p\u0103c\u0103le\u0219te pl\u0103cut ar\u0103t\xE2ndu-\u021Bi rezultatul pe loc. C\xE2nd ape\u0219i pe butonul de \u201ELike\u201D pe Instagram, inima se face ro\u0219ie instantaneu, de\u0219i confirmarea ajunge la server abia dup\u0103 c\xE2teva frac\u021Biuni de secund\u0103. \xCEn acela\u0219i fel, c\xE2nd deschizi YouTube sau LinkedIn, vezi \xEEnt\xE2i ni\u0219te dreptunghiuri gri care pulseaz\u0103 \xEEn locul pozelor \u0219i textelor, ceea ce \xEE\u021Bi d\u0103 senza\u021Bia c\u0103 pagina se \xEEncarc\u0103 mult mai repede dec\xE2t dac\u0103 ai vedea o roti\u021B\u0103 care se \xEEnv\xE2rte \xEEn gol.",stiai:"Utilizatorii percep ecranele <i>skeleton</i> ca fiind mai rapide dec\xE2t roti\u021Bele clasice de \xEEnc\u0103rcare, chiar la timp identic.",q:"Ce trebuie s\u0103 fac\u0103 o interfa\u021B\u0103 care folose\u0219te <i>optimistic UI</i> atunci c\xE2nd cererea c\u0103tre server e\u0219ueaz\u0103?",a:"Interfa\u021Ba trebuie s\u0103 anuleze vizual ac\u021Biunea afi\u0219at\u0103 prematur (de exemplu, s\u0103 readuc\u0103 butonul de <i>like</i> la starea ini\u021Bial\u0103) \u0219i s\u0103 afi\u0219eze un mesaj discret de eroare care \xEEi permite utilizatorului s\u0103 re\xEEncerce."},diegetic:{info:"\xCEn designul de jocuri video, interfa\u021Ba poate fi non-diegetic\u0103 \u2014 precum un HUD (<i>Heads-Up Display</i>) clasic suprapus peste ecran, vizibil doar juc\u0103torului \u2014 sau diegetic\u0103, integrat\u0103 direct \xEEn lumea fictiv\u0103 a jocului, astfel \xEEnc\xE2t at\xE2t personajul, \u0219i juc\u0103torul o percep. Shooterele competitive precum <i>Counter-Strike 2</i> \u0219i <i>Valorant</i> folosesc mai ales HUD (via\u021B\u0103, muni\u021Bie, bani \xEEn col\u021Buri), pentru c\u0103 informa\u021Bia trebuie citit\u0103 instantaneu. Excep\u021Bia cunoscut\u0103 este bomba: \xEEn CS \u0219i \xEEn Valorant nu exist\u0103 un cronometru mare pe ecran, iar timpul r\u0103mas se deduce din sunetul \u0219i lumina bombei, care bip\u0103ie \u0219i clipesc tot mai des (Fagerholt & Lorentzon, Chalmers University, 2009, pentru termenii diegetic / non-diegetic).",simplu:"\xCEn CS sau \xEEn Valorant ai \xEEn col\u021Burile ecranului via\u021Ba, gloan\u021Bele \u0219i banii, ca \u0219i cum ai purta ni\u0219te ochelari speciali pe care personajul nu \xEEi vede: asta e HUD-ul. Bomba e altfel: nu ai un ceas pe ecran, dar o auzi cum bip\u0103ie tot mai repede \u0219i \xEEi vezi ledul clipind. Informa\u021Bia vine din lumea jocului, nu dintr-un col\u021B al ecranului, \u0219i asta se nume\u0219te UI diegetic.",stiai:"\xCEn Fortnite, furtuna apare \u0219i pe hart\u0103 (HUD), dar \u0219i ca un zid mov pe care \xEEl vezi \xEEn jurul t\u0103u, \xEEn lumea jocului.",q:"Care este principalul dezavantaj al unei interfe\u021Be pur diegetice fa\u021B\u0103 de un HUD clasic?",a:"O interfa\u021B\u0103 diegetic\u0103 poate sacrifica viteza de citire \u0219i precizia \xEEn situa\u021Bii foarte rapide, deoarece elementele sunt supuse perspectivei, ilumin\u0103rii \u0219i mi\u0219c\u0103rii din lumea 3D a jocului."},styles:{info:"Evolu\u021Bia vizual\u0103 a butoanelor ilustreaz\u0103 modul \xEEn care familiaritatea utilizatorilor a schimbat nevoia de indicii fizice: skeuomorfismul din iPhone OS (2007) imita texturi reale, umbre \u0219i reflexii pentru a explica ecranele tactile aflate la \xEEnceput, \xEEn timp ce <i>flat design</i>-ul introdus de Apple \xEEn iOS 7 (2013) a eliminat ornamentele \xEEn favoarea culorilor plate \u0219i tipografiei. \xCEn 2014, Google a lansat <i>Material Design</i>, reintroduc\xE2nd straturi cu eleva\u021Bie \u0219i umbre subtile inspirate din fizica h\xE2rtiei, iar \xEEn iunie 2025 (WWDC 2025), Apple a introdus limbajul <i>Liquid Glass</i> (pentru iOS 26 / macOS Tahoe), bazat pe suprafe\u021Be translucide dinamice care refract\u0103 \u0219i reflect\u0103 con\u021Binutul din fundal (Sursa: Apple Inc., 2007, 2013, 2025; Google, 2014).",simplu:"La primul iPhone din 2007, butoanele ar\u0103tau ca ni\u0219te obiecte reale din sticl\u0103 sau piele ca s\u0103 \xEEn\u021Belegi imediat c\u0103 le po\u021Bi ap\u0103sa, pentru c\u0103 nimeni nu era obi\u0219nuit cu ecranele tactile. Dup\u0103 c\xE2\u021Biva ani, c\xE2nd toat\u0103 lumea a \xEEnv\u0103\u021Bat cum func\u021Bioneaz\u0103 telefonul, interfe\u021Bele au devenit plate \u0219i simple (iOS 7), apoi au rec\u0103p\u0103tat pu\u021Bin\u0103 ad\xE2ncime ca ni\u0219te foi de h\xE2rtie suprapuse (Material Design). \xCEn 2025, cu <i>Liquid Glass</i>, butonul arat\u0103 ca o lentil\u0103 transparent\u0103 de sticl\u0103 care se adapteaz\u0103 la ce este \xEEn spatele ei.",stiai:"La lansarea iOS 7 \xEEn 2013, eliminarea contururilor de buton a creat ini\u021Bial confuzie privind elementele ap\u0103sabile.",q:"De ce a fost necesar skeuomorfismul la \xEEnceputul erei smartphone \u0219i de ce a putut fi abandonat ulterior?",a:"Skeuomorfismul a func\u021Bionat ca o punte cognitiv\u0103 \xEEntre lumea fizic\u0103 \u0219i cea digital\u0103 atunci c\xE2nd utilizatorii nu aveau modele mentale pentru ecranele tactile, devenind ulterior redundant odat\u0103 cu alfabetizarea digital\u0103 a publicului."},quiz:{questions:[{q:"Conform Legii lui Fitts, care dintre urm\u0103toarele butoane de pe un telefon mobil este cel mai rapid \u0219i mai u\u0219or de ap\u0103sat cu degetul mare?",opts:["Un buton mic (24px) plasat \xEEn col\u021Bul din st\xE2nga sus al ecranului","Un buton lat (44px \xEEn\u0103l\u021Bime) plasat \xEEn partea de jos a ecranului","Un link text sub\u021Bire plasat \xEEn centrul unui paragraf"],ok:1},{q:"Ce se \xEEnt\xE2mpl\u0103 cu timpul de luare a unei decizii atunci c\xE2nd dubl\u0103m num\u0103rul de op\u021Biuni dintr-un meniu (Legea lui Hick)?",opts:["Timpul de decizie cre\u0219te logaritmic (\xEEncetine\u0219te, dar nu se dubleaz\u0103)","Timpul de decizie scade la jum\u0103tate","Timpul de decizie r\u0103m\xE2ne absolut identic indiferent de num\u0103rul de op\u021Biuni"],ok:0},{q:"Ce tip de tehnici sunt bannerele de cookie-uri cu butonul \u201EAccept\u0103 tot\u201D mare \u0219i colorat \u0219i op\u021Biunea \u201ERefuz\u0103\u201D ascuns\u0103 \xEEn submeniuri?",opts:["<i>Skeleton screens</i>","<i>Dark patterns</i> (<i>deceptive patterns</i>)","<i>Optimistic UI</i>"],ok:1},{q:"La slide-ul cu daltonismul, de ce butoanele \u201ESalveaz\u0103\u201D (verde) \u0219i \u201E\u0218terge\u201D (ro\u0219u) ar\u0103tau la fel pentru un daltonist?",opts:["Pentru c\u0103 erau prea mici","Pentru c\u0103 singura diferen\u021B\u0103 dintre ele era culoarea","Pentru c\u0103 textul era prea lung"],ok:1},{q:"\xCEn CS2, cum \xEE\u021Bi dai seama c\u0103 bomba e aproape s\u0103 explodeze, de\u0219i pe ecran nu ai niciun cronometru (un exemplu de interfa\u021B\u0103 diegetic\u0103)?",opts:["Apare un cronometru mare \xEEn mijlocul ecranului","Bomba bip\u0103ie tot mai des \u0219i ledul ei clipe\u0219te tot mai repede","Jocul se pune pe pauz\u0103 \u0219i te anun\u021B\u0103"],ok:1}]},final:{a:`Tehnologia ecranelor se schimb\u0103 rapid, \xEEns\u0103 sistemul nervos, percep\u021Bia vizual\u0103 \u0219i limitele memoriei de lucru ale omului au r\u0103mas acelea\u0219i, astfel \xEEnc\xE2t legile psihologiei umane r\u0103m\xE2n fundamentul oric\u0103rei interfe\u021Be noi.
2. <b>\xCEntrebare:</b> Cum putem echilibra obiectivele de business ale unei companii (conversii, timp petrecut \xEEn aplica\u021Bie) cu principiile unui design etic?`,concluzie:"De la modul \xEEn care ochii no\u0219tri scaneaz\u0103 un ecran \xEEn forma literei \u201EF\u201D \u0219i felul \xEEn care degetul caut\u0103 \u021Binte mari \u0219i apropiate, fiecare interfa\u021B\u0103 pe care o atingem zilnic este construit\u0103 pe reguli precise de psihologie cognitiv\u0103 \u0219i motorie. Atunci c\xE2nd aceste principii sunt respectate \u2014 prin accesibilitate, feedback instantaneu \u0219i claritate vizual\u0103 \u2014 tehnologia devine invizibil\u0103 \u0219i ne ajut\u0103 s\u0103 ne atingem scopul f\u0103r\u0103 efort. \xCEn schimb, atunci c\xE2nd acelea\u0219i mecanisme psihologice sunt folosite \xEEmpotriva noastr\u0103 prin <i>dark patterns</i> sau scroll infinit, interfa\u021Ba ne consum\u0103 aten\u021Bia \u0219i ne induce decizii pe care nu ni le-am dorit. \xCEn final, indiferent dac\u0103 vorbim despre un buton din 2007 sau despre o suprafa\u021B\u0103 <i>Liquid Glass</i> din 2025, designul bun r\u0103m\xE2ne acela care respect\u0103 limitele umane \u0219i pune controlul \xEEn m\xE2inile utilizatorului.",qa:[{q:"Dac\u0103 multe principii psihologice (precum Legea lui Fitts sau Legea lui Hick) dateaz\u0103 din anii 1950, de ce mai sunt relevante ast\u0103zi pentru ecrane tactile sau interfe\u021Be 3D?",a:"Tehnologia ecranelor se schimb\u0103 rapid, \xEEns\u0103 sistemul nervos, percep\u021Bia vizual\u0103 \u0219i limitele memoriei de lucru ale omului au r\u0103mas acelea\u0219i, astfel \xEEnc\xE2t legile psihologiei umane r\u0103m\xE2n fundamentul oric\u0103rei interfe\u021Be noi."},{q:"Cum putem echilibra obiectivele de business ale unei companii (conversii, timp petrecut \xEEn aplica\u021Bie) cu principiile unui design etic?",a:"Un design etic ob\u021Bine reten\u021Bie pe termen lung prin \xEEncredere, claritate \u0219i reducerea fric\u021Biunii reale (precum eliminarea \xEEnregistr\u0103rii obligatorii la plat\u0103), evit\xE2nd manipularea pe termen scurt care duce la frustrare \u0219i abandonul produsului."},{q:"Care este cea mai frecvent\u0103 gre\u0219eal\u0103 pe care o fac studen\u021Bii la \xEEnceput \xEEn proiectarea unei interfe\u021Be?",a:"Cea mai frecvent\u0103 gre\u0219eal\u0103 este proiectarea interfe\u021Bei pe baza propriilor preferin\u021Be estetice (\u201Emie \xEEmi place cum arat\u0103\u201D), ignor\xE2nd testarea cu utilizatori reali, contrastul de accesibilitate \u0219i ierarhia clar\u0103 a ac\u021Biunilor principale."}]}};var ap={type:"change"},Ru={type:"start"},op={type:"end"},Oo=new ji,rp=new In,S_=Math.cos(70*Bh.DEG2RAD),Bt=new I,hn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Au=1e-6,Fo=class extends To{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Kt,this._lastTargetPosition=new I,this._quat=new Kt().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ya,this._sphericalDelta=new Ya,this._scale=1,this._panOffset=new I,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new I,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T_.bind(this),this._onPointerDown=w_.bind(this),this._onPointerUp=A_.bind(this),this._onContextMenu=U_.bind(this),this._onMouseWheel=P_.bind(this),this._onKeyDown=L_.bind(this),this._onTouchStart=I_.bind(this),this._onTouchMove=D_.bind(this),this._onMouseDown=R_.bind(this),this._onMouseMove=C_.bind(this),this._interceptControlDown=N_.bind(this),this._interceptControlUp=z_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ap),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Bt.length();r=this._clampDistance(o*this._scale);let c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Oo.origin.copy(this.object.position),Oo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oo.direction))<S_?this.object.lookAt(this.target):(rp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oo.intersectPlane(rp,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Au||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Au||this._lastTargetPosition.distanceToSquared(this.target)>Au?(this.dispatchEvent(ap),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let a=Bt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function w_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function T_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function A_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(op),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function R_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xt.DOLLY;break;case ts.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}break;case ts.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Ru)}function C_(n){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function P_(n){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(n.preventDefault(),this.dispatchEvent(Ru),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(op))}function L_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function I_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Ru)}function D_(n){switch(this._trackPointer(n),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xt.NONE}}function U_(n){this.enabled!==!1&&n.preventDefault()}function N_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ho=class extends Vs{constructor(){super();let e=new Oe;e.deleteAttribute("uv");let t=new st({side:Xt}),i=new st,s=new Vn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Q(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new Q(e,i);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let o=new Q(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Q(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Q(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Q(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Q(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let p=new Q(e,ta(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let m=new Q(e,ta(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let f=new Q(e,ta(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let v=new Q(e,ta(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new Q(e,ta(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let u=new Q(e,ta(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ta(n){let e=new Qe;return e.color.setScalar(n),e}var ja=new I;function Tn(n,e,t,i,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),c=Math.PI/4;ja.copy(e),ja[i]=0,ja.normalize();let l=.5*r/(r+o),h=1-ja.angleTo(n)/c;return Math.sign(ja[t])===1?h*l:o/(r+o)+l+l*(1-h)}var en=class extends Oe{constructor(e=1,t=1,i=1,s=2,a=.1){if(s=s*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new I,c=new I,l=new I(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,f=new I,v=.5/s;for(let g=0,u=0;g<h.length;g+=3,u+=2)switch(o.fromArray(h,g),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(o.x)+c.x*a,h[g+1]=l.y*Math.sign(o.y)+c.y*a,h[g+2]=l.z*Math.sign(o.z)+c.z*a,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:f.set(1,0,0),p[u+0]=Tn(f,c,"z","y",a,i),p[u+1]=1-Tn(f,c,"y","z",a,t);break;case 1:f.set(-1,0,0),p[u+0]=1-Tn(f,c,"z","y",a,i),p[u+1]=1-Tn(f,c,"y","z",a,t);break;case 2:f.set(0,1,0),p[u+0]=1-Tn(f,c,"x","z",a,e),p[u+1]=Tn(f,c,"z","x",a,i);break;case 3:f.set(0,-1,0),p[u+0]=1-Tn(f,c,"x","z",a,e),p[u+1]=1-Tn(f,c,"z","x",a,i);break;case 4:f.set(0,0,1),p[u+0]=1-Tn(f,c,"x","y",a,e),p[u+1]=1-Tn(f,c,"y","x",a,t);break;case 5:f.set(0,0,-1),p[u+0]=Tn(f,c,"x","y",a,e),p[u+1]=1-Tn(f,c,"y","x",a,t);break}}};var Ut={base:16316145,ink:2500912,passive:14670544,steel:10330795,blue:4085358,stone:14999766,accent:15223335,error:12852794,done:1931860,text:1316120},O_=[Ut.base,Ut.passive,Ut.base,Ut.passive,Ut.base],ot={linear:n=>n,inOutCubic:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,outCubic:n=>1-Math.pow(1-n,3),outQuint:n=>1-Math.pow(1-n,5),inCubic:n=>n*n*n,outBack:n=>1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2)},ko=[],F_={speed:1},Ja={x:0,y:0};function ht(n,e,t=ot.inOutCubic){return new Promise(i=>{if(n<=0){e(1),i();return}ko.push({t:0,dur:n,fn:e,e:t,res:i})})}function cp(n){for(let e=ko.length-1;e>=0;e--){let t=ko[e];t.t+=n*F_.speed;let i=Math.min(1,t.t/t.dur);t.fn(t.e(i)),i>=1&&(ko.splice(e,1),t.res())}}var it=n=>ht(n,()=>{},ot.linear);var H_=null;function lp(n){H_=n}function Bo(n,e="lbl",t=!1){let i=document.createElement("div");return i.className=e,t?i.innerHTML=n:i.textContent=n,new Do(i)}var k_=n=>{let e=new We(n).getHex();return e===Ut.ink?{roughness:.4,metalness:.18}:e===Ut.steel?{roughness:.3,metalness:.72}:e===Ut.blue?{roughness:.48,metalness:.12}:e===Ut.passive||e===Ut.stone?{roughness:.78,metalness:.02}:e===Ut.accent||e===Ut.done||e===Ut.error?{roughness:.35,metalness:.08}:{roughness:.45,metalness:.05}},as=null;function B_(){if(as)return as;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createImageData(256,256);for(let i=0;i<t.data.length;i+=4){let s=118+Math.random()*20;t.data[i]=t.data[i+1]=t.data[i+2]=s,t.data[i+3]=255}return e.putImageData(t,0,0),as=new Dt(n),as.wrapS=as.wrapT=un,as.repeat.set(3,3),as}function rn(n){return new st({color:n,...k_(n),transparent:!0,bumpMap:B_(),bumpScale:.5})}function Xn(n,e){n.userData.alpha=e,n.traverse(t=>{t.material&&((Array.isArray(t.material)?t.material:[t.material]).forEach(s=>{s.userData.baseOpacity===void 0&&(s.userData.baseOpacity=s.opacity),s.opacity=s.userData.baseOpacity*e}),t.userData.shadow&&(t.castShadow=e>.4),t.isMesh&&(t.visible=e>.002)),t.isCSS2DObject&&(t.element.style.opacity=e),t.isCSS3DObject&&(t.userData.a3=e,t.element.style.opacity=e*(t.userData.fog??1))})}function Ka(n,e,t=.4){let i=n.userData.alpha??1;return ht(t,s=>Xn(n,i+(e-i)*s),ot.outCubic)}var l1=new I(0,1,0);function Gt(n){let e={group:new Ie,labelsOn:!1,busy:!1,layout:"panel",view:{pos:[0,6,26],target:[0,4,0]},actions:[],_status:"",...n};return e.lbl=(t,i="lbl",s=!1)=>{let a=Bo(t,i,s);return a.visible=e.labelsOn,a},e.setCode=t=>{e.panel.code=t,e.onCode?.(e)},e.status=t=>{e._status=t,e.onStatus?.(e,t)},e}var yt=-.53,up=.35,V_=.18,dp=(n,e,t)=>{let i=new Qt,s=-n/2,a=-e/2;return i.moveTo(s+t,a),i.lineTo(s+n-t,a),i.quadraticCurveTo(s+n,a,s+n,a+t),i.lineTo(s+n,a+e-t),i.quadraticCurveTo(s+n,a+e,s+n-t,a+e),i.lineTo(s+t,a+e),i.quadraticCurveTo(s,a+e,s,a+e-t),i.lineTo(s,a+t),i.quadraticCurveTo(s,a,s+t,a),i},hp=(n,e)=>{let t=new Gn(n,{depth:e,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:16});return t.rotateX(-Math.PI/2),t.translate(0,-e-.03,0),t},rs=null;function W_(){if(rs)return rs;let n=document.createElement("canvas");n.width=1024,n.height=32;let e=n.getContext("2d");e.fillStyle="#e4e0d6",e.fillRect(0,0,1024,32),e.fillStyle="#9a958a";for(let t=0;t<=1024;t+=8){let i=t%80===0?20:t%40===0?13:7;e.fillRect(t,32-i,1,i)}return rs=new Dt(n),rs.colorSpace=gt,rs.wrapS=un,rs.anisotropy=4,rs}function mp({w:n=14,d:e=9,r:t=.6,x:i=0,z:s=0,round:a=0}={}){let r=new Ie;r.position.set(i,0,s);let o=a?(()=>{let f=new Qt;return f.absarc(0,0,a,0,Math.PI*2),f})():dp(n,e,t),c=new Q(hp(o,up),rn(Ut.stone));c.receiveShadow=!0,c.castShadow=!0;let l=a?(()=>{let f=new Qt;return f.absarc(0,0,a-.15,0,Math.PI*2),f})():dp(n-.3,e-.3,Math.max(.1,t-.15)),h=new Q(hp(l,V_),rn(Ut.ink));h.position.y=-up-.03,r.add(c,h);let d=a?a*1.1:n-2*t-.6,p=W_().clone();p.needsUpdate=!0,p.repeat.set(d/6,1);let m=new Q(new Mt(d,.32),new st({map:p,roughness:.8}));return m.rotation.x=-Math.PI/2,m.position.set(0,.004,(a||e/2)-.42),m.receiveShadow=!0,r.add(m),r.userData.isSet=!0,r}var na=null;function X_(){if(na)return na;let n=1024,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=n/48,s=(a,r)=>{let o=Math.hypot(a-n/2,r-n/2)/i;return o<14?1:o>24?0:1-(o-14)/10};for(let a=0;a<=24;a++){let r=Math.round(a*2*i)+.5;for(let o=0;o<n;o+=4){let c=s(r,o),l=s(o,r);c>0&&(t.fillStyle=`rgba(213,208,197,${.45*c})`,t.fillRect(r,o,1,4)),l>0&&(t.fillStyle=`rgba(213,208,197,${.45*l})`,t.fillRect(o,r,4,1))}}for(let a=0;a<=8;a++)for(let r=0;r<=8;r++){let o=a*6*i,c=r*6*i,l=s(o,c);l<=0||(t.fillStyle=`rgba(189,183,170,${.9*l})`,t.fillRect(o-6,c-.5,13,2),t.fillRect(o-.5,c-6,2,13))}return na=new Dt(e),na.colorSpace=gt,na.anisotropy=8,na}function gp(){let n=new Q(new Mt(48,48),new Qe({map:X_(),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=yt+.004,n.userData.isSet=!0,n}var ia={base:{fog:15987180,sun:16775406},acril:{fog:15988218,sun:16775406},bauhaus:{fog:15132908,sun:16775406},zen:{fog:15327956,sun:16769716},origami:{fog:15854819,sun:16774890},tehno:{fog:14473941,sun:15922943},galerie:{fog:15459802,sun:16773336},space:{fog:15920354,sun:16774374},lut:{fog:15655635,sun:16772829},comic:{fog:16511964,sun:16777215},epoci:{fog:15657957,sun:16774890},arena:{fog:13625083,sun:16774372},scifi:{fog:856343,sun:12114175,sunI:.55,hemiI:.22,envI:.3,fogDist:{near:36,far:64}},neon:{fog:790044,sun:9411839,sunI:.35,hemiI:.16,envI:.22,fogDist:{near:34,far:60}}},Be=(n,e)=>n+Math.random()*(e-n),di=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function vp(n=0){let e=document.createElement("canvas");e.width=512,e.height=16;let t=e.getContext("2d"),i=t.createLinearGradient(0,0,512,0),s=["#b9e6fd","#cdd3fe","#dcc2fd","#f5cffd","#fdcbd3","#fdefbf","#c8f8ee","#b9e6fd"];s.forEach((r,o)=>i.addColorStop((o/(s.length-1)+n)%1,r)),t.fillStyle=i,t.fillRect(0,0,512,16);let a=new Dt(e);return a.colorSpace=gt,a.wrapS=un,a}function Vo(n,{slabs:e,ribbon:t,drops:i,caustics:s,stream:a=[]}){let r=new Ie;r.userData.isSet=!0,n.group.add(r);let o=new $t({color:16777215,transparent:!0,opacity:.32,roughness:.05,metalness:0,iridescence:1,iridescenceIOR:1.35,iridescenceThicknessRange:[180,820],clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.2,depthWrite:!1}),c=[];for(let[S,M,b,P,U,z,D]of e){let k=new Ie,F=new Q(new Oe(S*.9,M*.22,b*.86),new Qe({map:vp(D),toneMapped:!1}));F.position.y=-M*.08;let V=new Q(new en(S,M,b,4,Math.min(.14,M/4)),o);V.renderOrder=2;let O=new Pa(new Ha(new Oe(S,M,b)),new Ji({color:16777215,transparent:!0,opacity:.9}));O.renderOrder=3,k.add(F,V,O),k.position.set(P,U,z),r.add(k),c.push(F.material)}let l=[];for(let S of a)for(let M=0;M<S.n;M++){let b=new Ie,P=new Q(new Oe(S.w*.88,.08,S.d*.84),new Qe({map:vp(M*.17%1),toneMapped:!1})),U=new Q(new en(S.w,.26,S.d,3,.06),o);U.renderOrder=2;let z=new Pa(new Ha(new Oe(S.w,.26,S.d)),new Ji({color:16777215,transparent:!0,opacity:.9}));z.renderOrder=3,b.add(P,U,z),b.userData={col:S,k:M/S.n,ry:Be(-.5,.5),rx:Be(-.12,.12)},c.push(P.material),l.push(b)}let h=S=>{for(let M of l){let{col:b,k:P,ry:U,rx:z}=M.userData,D=(P+S*b.speed)%1;M.position.set(b.x+Math.sin(D*6+U*4)*.35,b.y0+D*(b.y1-b.y0),b.z),M.rotation.set(z,U+D*.6,Math.sin(D*5)*.06),M.scale.setScalar(Math.max(.001,Math.min(1,D*6,(1-D)*6)))}},d=new $t({color:16777215,metalness:1,roughness:.06,iridescence:.3,iridescenceIOR:1.6,envMapIntensity:2.4}),p=new Ie;r.add(p),l.forEach(S=>p.add(S)),h(0);let m=new Q(new bt,d);m.scale.z=.38,p.add(m);let f=200,v=22,g=S=>{let M=[];for(let b=0;b<=24;b++){let P=b/24;M.push(new I(-t.len/2+P*t.len,t.y+Math.sin(P*7+S*.5)*t.amp+Math.sin(P*3.1-S*.3)*t.amp*.6,(t.z+Math.cos(P*5+S*.4)*t.amp*1.2)/.38))}return M},u=new I,y=S=>{let M=new Da(g(S)),b=new Ys(M,f,t.r,v,!1),P=b.attributes.position,U=v+1;for(let z=0;z<=f;z++){M.getPointAt(z/f,u);let D=.55+.45*Math.sin(z/f*Math.PI*5+S*.6);for(let k=0;k<U;k++){let F=z*U+k;P.setXYZ(F,u.x+(P.getX(F)-u.x)*D,u.y+(P.getY(F)-u.y)*D,u.z+(P.getZ(F)-u.z)*D)}}b.computeVertexNormals(),m.geometry.dispose(),m.geometry=b};y(0);let _=i.map(([S,M,b,P])=>{let U=new Q(new Ft(P,48,32),d);return U.position.set(S,M,b),U.scale.y=.92,U.userData={y:M,p:Be(0,6)},p.add(U),U}),x=new _n({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime;
      vec3 hue(float h){ return clamp(abs(mod(h*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0); }
      void main(){
        vec2 p = vUv * vec2(9.0, 6.0);
        float c = 0.0;
        for (int i = 0; i < 4; i++) {
          float fi = float(i);
          p += vec2(sin(p.y * 1.3 + uTime * 0.35 + fi), cos(p.x * 1.1 - uTime * 0.28 + fi * 2.0)) * 0.55;
          c += 0.05 / (abs(sin(p.x * 0.9) * sin(p.y * 0.9)) + 0.08);
        }
        c = clamp(c * 0.25, 0.0, 1.5);
        float m = smoothstep(0.5, 0.15, length((vUv - 0.5) * vec2(1.0, 1.3)));
        vec3 col = mix(vec3(1.0), hue(vUv.x * 0.8 + c * 0.15 + uTime * 0.03), 0.75);
        gl_FragColor = vec4(col, pow(c, 1.4) * m * 0.4);
      }`}),R=new Q(new Mt(s.w,s.d),x);R.rotation.x=-Math.PI/2,R.position.set(s.x,yt+.01,s.z),r.add(R);let E=0,w=0;return{group:r,update(S,M){E+=S,p.visible=M,x.uniforms.uTime.value=E,c.forEach((b,P)=>{b.map.offset.x=(E*.02+P*.13)%1}),_.forEach(b=>{b.position.y=b.userData.y+Math.sin(E*.8+b.userData.p)*.5}),M&&w++%2===0&&y(E),M&&l.length&&h(E)}}}function yp(n,{blocks:e,floating:t}){let i=new Ie;i.userData.isSet=!0,n.group.add(i);let s={red:14034984,navy:735572,yellow:15906565,white:16053489,gray:13620186},a=d=>new st({color:s[d]??d,roughness:.38,metalness:.05}),r={box:d=>new en(d[0],d[1],d[2],4,Math.min(.12,d[1]/4)),cyl:d=>new nt(d[0],d[0],d[1],72),cone:d=>new $s(d[0],d[1],64),ball:d=>new Ft(d[0],48,32),arc:d=>new bn(d[0],d[1],32,96,Math.PI),ring:d=>new bn(d[0],d[1],24,96)};for(let d of e){let p=new Q(r[d.k](d.a),a(d.c));p.position.set(...d.p),d.r&&p.rotation.set(...d.r),p.castShadow=p.receiveShadow=!0,i.add(p)}let o=new Ie;i.add(o);let c=t.map(d=>{let p=new Q(r[d.k](d.a),a(d.c));return p.position.set(...d.p),p.rotation.set(...d.r||[0,0,0]),p.castShadow=!0,p.userData={home:p.position.clone(),rot:p.rotation.clone(),p:Be(0,6),spin:d.spin??.15},o.add(p),p}),l=0,h=1;return{group:i,enter(){h=0},update(d,p){l+=d,o.visible=p,h=Math.min(1,h+d/1.6),c.forEach((m,f)=>{let v=m.userData,u=1-di(Math.min(1,Math.max(0,h*1.6-f*.06)));m.position.set(v.home.x+u*(f%2?3:-3),v.home.y+Math.sin(l*.6+v.p)*.3+u*2,v.home.z),m.rotation.set(v.rot.x+u*Math.PI,v.rot.y+l*v.spin,v.rot.z+u*Math.PI*(f%2?1:-1))})}}}function Wo(n,{base:e,tray:t,blocks:i,ferns:s,pebbles:a,sun:r,pond:o=null,lantern:c=null}){let l=new Ie;l.userData.isSet=!0,n.group.add(l);let h=(W,Y={})=>new st({color:W,roughness:.85,metalness:0,...Y}),d=h(15328215,{roughness:.95}),p=h(13145702,{roughness:.7}),m=h(15855077,{roughness:.9}),f=(W,Y,Z,oe,ae,ve,ke,pe=.06)=>{let Me=new Q(new en(W,Y,Z,3,pe),oe);return Me.position.set(ae,ve,ke),Me.castShadow=Me.receiveShadow=!0,l.add(Me),Me};f(...e,d,.12);let[v,g,u,y,_,x]=t;f(v,g,u,p,y,_,x,.06);let R=_+g/2;f(v-.5,.16,u-.5,h(4414510,{roughness:1}),y,R,x,.04);for(let[W,Y,Z,oe,ae]of i)f(W,Y,Z,p,oe,R+Y/2,ae,.05),f(W-.3,.18,Z-.3,m,oe,R+Y+.09,ae,.04);let E=new tt,w=new Kt,S=new We,M=new I,b=new I,P=(W,Y,Z,oe,ae,ve,ke)=>Math.abs(W-ae)<Z/2+ke&&Math.abs(Y-ve)<oe/2+ke,U=(W,Y)=>!i.some(([Z,,oe,ae,ve])=>P(W,Y,Z,oe,ae,ve,.1))&&!(o&&P(W,Y,o[0],o[1],o[2],o[3],.25))&&!(c&&P(W,Y,1.6,1.6,c[0],c[1],.1)),z=1400,D=new Ca(new Va(1,1),h(16777215,{roughness:1,flatShading:!0}),z),k=[5139253,6257980,4151851,7310405,5666362,8231503],F=0;for(;F<z;){let W=y+Be(-v/2+.5,v/2-.5),Y=x+Be(-u/2+.5,u/2-.5);if(!U(W,Y))continue;let Z=Be(.12,.36);w.setFromEuler(new yn(Be(0,3),Be(0,3),Be(0,3))),E.compose(M.set(W,R+.08+Be(-.03,.05),Y),w,b.set(Z,Z*.45,Z)),D.setMatrixAt(F,E),D.setColorAt(F,S.setHex(k[F%k.length])),F++}D.castShadow=D.receiveShadow=!0,l.add(D);let V=a.length*14,O=new Ca(new bo(1,1),h(16777215,{roughness:.8}),V),j=[12170410,14078407,9407364,14999768,10657172];for(let W=0;W<V;W++){let[Y,Z,oe]=a[Math.floor(W/14)],ae=Be(.14,.34);w.setFromEuler(new yn(0,Be(0,3),0)),E.compose(M.set(Y+Be(-oe,oe),R+.16,Z+Be(-oe*.6,oe*.6)),w,b.set(ae*1.3,ae*.6,ae)),O.setMatrixAt(W,E),O.setColorAt(W,S.setHex(j[W%j.length]))}O.castShadow=O.receiveShadow=!0,l.add(O);let ne=null;if(o){let[W,Y,Z,oe]=o,ae=h(14275527,{roughness:.9});for(let[Ve,at,H,_e]of[[W+.5,.25,0,-Y/2],[W+.5,.25,0,Y/2],[.25,Y,-W/2,0],[.25,Y,W/2,0]])f(Ve,.3,at,ae,Z+H,R+.1,oe+_e,.06);let ve=new Q(new Mt(W,Y),h(2043945,{roughness:1}));ve.rotation.x=-Math.PI/2,ve.position.set(Z,R-.02,oe),l.add(ve);let ke=[h(16742959,{roughness:.5}),h(16183784,{roughness:.5})],pe=[0,1,2].map(Ve=>{let at=new Q(new Fa(.12,.45,4,10),ke[Ve%2]);at.rotation.z=Math.PI/2;let H=new Ie;return H.add(at),H.userData.p=Ve*2.1,l.add(H),H}),Me=new Q(new Mt(W,Y),new $t({color:2902590,roughness:.06,metalness:.05,clearcoat:1,transparent:!0,opacity:.72}));Me.rotation.x=-Math.PI/2,Me.position.set(Z,R+.14,oe),Me.receiveShadow=!0,l.add(Me);let He=[0,1,2].map(()=>{let Ve=new Q(new Wa(.9,1,56),new Qe({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));return Ve.rotation.x=-Math.PI/2,Ve.position.y=R+.16,l.add(Ve),Ve}),ze=0,Le=Z,Je=oe;ne=(Ve,at,H)=>{H&&(ze=0,Le=Z+Be(-W/4,W/4),Je=oe+Be(-Y/4,Y/4)),ze+=Ve,ze>5.5&&(ze=0,Le=Z+Be(-W/4,W/4),Je=oe+Be(-Y/4,Y/4)),He.forEach((_e,te)=>{let se=(ze-te*.45)/2.6,we=se>0&&se<1;_e.visible=we,we&&(_e.position.x=Le,_e.position.z=Je,_e.scale.setScalar(.1+se*Math.min(W,Y)*.42),_e.material.opacity=.55*(1-se))}),pe.forEach((_e,te)=>{let se=at*.35+_e.userData.p;_e.position.set(Z+Math.cos(se)*W*.3,R+.05,oe+Math.sin(se)*Y*.28),_e.rotation.y=-se-Math.PI/2*(te%2,1)})}}let ue=null;if(c){let[W,Y]=c,Z=h(13617339,{roughness:.95}),oe=new Ie,ae=(pe,Me,He=Z)=>{let ze=new Q(pe,He);return ze.position.y=Me,ze.castShadow=ze.receiveShadow=!0,oe.add(ze),ze};ae(new nt(.75,.85,.35,8),.18),ae(new nt(.22,.28,1.6,8),1.15),ae(new Oe(1.2,.25,1.2),2.05);let ve=new Q(new Oe(.7,.62,.7),new Qe({color:16762746,toneMapped:!1}));ve.position.y=2.5,oe.add(ve);for(let[pe,Me]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]]){let He=ae(new Oe(.14,.62,.14),2.5);He.position.x=pe,He.position.z=Me}let ke=ae(new $s(1.15,.75,4),3.18);ke.rotation.y=Math.PI/4,ae(new Ft(.16,12,8),3.62),ue=new Vn(16759142,0,9,1.8),ue.position.y=2.5,oe.add(ue),oe.position.set(W,R,Y),l.add(oe),ue.userData.glow=ve}let ye=h(5208628,{roughness:.7,side:jt}),Se=h(7050309,{roughness:.7,side:jt}),X=new Qt;X.moveTo(0,0),X.quadraticCurveTo(.09,.16,0,.42),X.quadraticCurveTo(-.09,.16,0,0);let de=new qs(X,4),Pe=(W,Y)=>{let Z=new Ie;for(let oe=0;oe<16;oe++){let ae=oe/16;for(let ve of[-1,1]){let ke=new Q(de,Y);ke.position.set(0,ae*W,-ae*ae*W*.45),ke.rotation.set(-.5-ae*.6,0,ve*(1.15-ae*.3)),ke.scale.setScalar((1-ae*.85)*W*.42),ke.castShadow=!0,Z.add(ke)}}return Z},me=s.map(([W,Y,Z,oe])=>{let ae=new Ie;for(let ve=0;ve<Z;ve++){let ke=Pe(oe*Be(.75,1.1),ve%2?ye:Se);ke.rotation.y=ve/Z*Math.PI*2+Be(-.2,.2),ae.add(ke)}return ae.position.set(W,R+.05,Y),ae.userData.p=Be(0,6),l.add(ae),ae}),fe=new Ie,ge=new Qt;ge.moveTo(0,0),ge.bezierCurveTo(.55,.35,.5,1.1,0,1.6),ge.bezierCurveTo(-.5,1.1,-.55,.35,0,0);let Ae=new qs(ge,8),Ge=new Qe({colorWrite:!1,depthWrite:!1,side:jt});for(let W=0;W<70;W++){let Y=new Q(Ae,Ge);Y.castShadow=!0,Y.position.set(Be(-6,6),Be(-2.5,2.5),Be(-4,4)),Y.rotation.set(Be(0,6),Be(0,6),Be(0,6)),Y.scale.setScalar(Be(.9,1.7)),Y.userData.p=Be(0,6),fe.add(Y)}let ie=new I(...r);fe.position.copy(new I(2,6,0).lerp(ie,.4)),fe.lookAt(n.group.localToWorld(ie.clone())),l.add(fe);let N=380,A=new Float32Array(N*3),ee=new Float32Array(N);for(let W=0;W<N;W++)A.set([Be(-16,18),Be(2,18),Be(-5,6)],W*3),ee[W]=Be(0,100);let q=new bt;q.setAttribute("position",new Jt(A,3));let he=document.createElement("canvas");he.width=he.height=64;let re=he.getContext("2d"),Te=re.createRadialGradient(32,32,0,32,32,32);Te.addColorStop(0,"rgba(255,240,200,1)"),Te.addColorStop(1,"rgba(255,220,160,0)"),re.fillStyle=Te,re.fillRect(0,0,64,64);let be=new La(q,new Ws({size:.14,map:new Dt(he),transparent:!0,depthWrite:!1,blending:ai,color:16767386,opacity:.8})),L=A.slice();l.add(be);let T=0,$=!1;return{group:l,enter(){$=!0},update(W,Y){if(be.visible=Y,fe.visible=Y,ue&&(ue.intensity=Y?6*(.9+.1*Math.sin(T*7)*Math.sin(T*3.1)):0),!Y)return;T+=W,ne&&(ne(W,T,$),$=!1),fe.children.forEach((oe,ae)=>{oe.rotation.z+=Math.sin(T*.9+oe.userData.p)*.004,oe.position.x+=Math.sin(T*.5+ae)*.002}),fe.rotation.z=Math.sin(T*.25)*.05,me.forEach(oe=>{oe.rotation.z=Math.sin(T*.7+oe.userData.p)*.02});let Z=q.attributes.position;for(let oe=0;oe<N;oe++){let ae=ee[oe];Z.setXYZ(oe,L[oe*3]+Math.sin(T*.2+ae)*.4,L[oe*3+1]+(T*.15+ae)%4-2,L[oe*3+2]+Math.cos(T*.17+ae)*.4)}Z.needsUpdate=!0}}}function _p(n,{sheets:e,screen:t,rocks:i,cranes:s,planes:a}){let r=new Ie;r.userData.isSet=!0,n.group.add(r);let o=v=>new st({color:v,roughness:.92,metalness:0,flatShading:!0,side:jt});for(let[v,g,u,y,_,x,R,E]of e){let w=new Q(new Oe(v,g,u),o(E));w.position.set(y,_,x),w.rotation.y=R,w.castShadow=w.receiveShadow=!0,r.add(w)}{let{n:v,pw:g,h:u,depth:y,x:_,z:x,col:R}=t,E=[];for(let M=0;M<v;M++){let b=M*g,P=(M+1)*g,U=M%2?y:0,z=M%2?0:y;E.push(b,0,U,P,0,z,P,u,z,b,0,U,P,u,z,b,u,U)}let w=new bt;w.setAttribute("position",new $e(E,3)),w.computeVertexNormals();let S=new Q(w,o(R));S.position.set(_-v*g/2,yt,x),S.castShadow=S.receiveShadow=!0,r.add(S)}for(let[v,g,u,y,_]of i){let x=new Q(new Va(v,0),o(y));x.position.set(g,yt+v*(_??.7)*.8,u),x.scale.y=_??.7,x.rotation.set(Be(0,1),Be(0,6),Be(0,1)),x.castShadow=x.receiveShadow=!0,r.add(x)}let c=(v,g,u)=>{let y=new bt;return y.setAttribute("position",new $e([...v,...g,...u],3)),y.computeVertexNormals(),y},l=(v,g)=>{let u=new Ie,y=o(v),_=E=>{let w=new Q(E,y);return w.castShadow=!0,u.add(w),w};_(c([-.9,0,0],[.9,0,0],[0,.55,.12])),_(c([-.9,0,0],[.9,0,0],[0,.55,-.12])),_(c([.6,.05,0],[1.7,1.2,0],[.75,.25,.05])),_(c([1.7,1.2,0],[1.95,1.05,0],[1.6,1.05,.03])),_(c([-.6,.05,0],[-1.8,1,0],[-.75,.25,.05]));let x=new Ie,R=new Ie;return x.add(new Q(c([-.55,0,0],[.55,0,0],[.1,0,1.6]),y)),R.add(new Q(c([-.55,0,0],[.55,0,0],[.1,0,-1.6]),y)),x.position.y=R.position.y=.35,x.children[0].castShadow=R.children[0].castShadow=!0,u.add(x,R),u.scale.setScalar(g),u.userData.wings=[x,R],u},h=(v,g)=>{let u=new Ie,y=o(v);for(let _ of[c([1.4,0,0],[-1,0,0],[-1,0,1.1]),c([1.4,0,0],[-1,0,0],[-1,0,-1.1]),c([1.4,0,0],[-1,0,0],[-1,-.45,.05]),c([1.4,0,0],[-1,0,0],[-1,-.45,-.05])]){let x=new Q(_,y);x.castShadow=!0,u.add(x)}return u.scale.setScalar(g),u},d=new Ie;r.add(d);let p=[...s.map(([v,g,u,y,_,x])=>{let R=l(_,y);return R.position.set(v,g,u),R.rotation.y=x,R.userData.home=R.position.clone(),R.userData.ry=x,R.userData.p=Be(0,6),d.add(R),R}),...a.map(([v,g,u,y,_,x])=>{let R=h(_,y);return R.position.set(v,g,u),R.rotation.y=x,R.userData.home=R.position.clone(),R.userData.ry=x,R.userData.p=Be(0,6),d.add(R),R})],m=0,f=1;return{group:r,enter(){f=0},update(v,g){d.visible=g,g&&(m+=v,f=Math.min(1,f+v/1.4),p.forEach((u,y)=>{let _=u.userData,x=di(Math.min(1,Math.max(0,f*1.5-y*.07)));if(u.scale.y=Math.max(.02,x)*u.scale.x,u.position.set(_.home.x+Math.sin(m*.3+_.p)*.6,_.home.y+Math.sin(m*.7+_.p)*.35,_.home.z),u.rotation.set(Math.sin(m*.5+_.p)*.08,_.ry+Math.sin(m*.2+_.p)*.15,Math.sin(m*.6+_.p)*.1),_.wings){let R=Math.sin(m*2.2+_.p)*.45;_.wings[0].rotation.x=R,_.wings[1].rotation.x=-R}}))}}}var bp=n=>new Qe({color:n,toneMapped:!1});function Mp(n,e,t,i,s=48){let a=document.createElement("canvas");a.width=Math.ceil(e*s),a.height=Math.ceil(t*s);let r=a.getContext("2d");r.translate(a.width/2,a.height/2),r.scale(s,-s),r.strokeStyle=i,r.lineCap=r.lineJoin="round";for(let[c,l,h]of[[1.6,.5,.35],[.7,.28,.55]]){r.filter=`blur(${c*s*.5}px)`,r.globalAlpha=h,r.lineWidth=l;for(let d of n)r.beginPath(),d.forEach(([p,m],f)=>f?r.lineTo(p,m):r.moveTo(p,m)),r.stroke()}let o=new Dt(a);return o.colorSpace=gt,o}function Go({lines:n,color:e,css:t,r:i=.09,pos:s,rotY:a=0}){let r=new Ie,o=bp(e);for(let u of n){let y=new Na;for(let _=1;_<u.length;_++)y.add(new Ua(new I(u[_-1][0],u[_-1][1],0),new I(u[_][0],u[_][1],0)));r.add(new Q(new Ys(y,Math.max(8,u.length*6),i,8,!1),o));for(let _ of[u[0],u[u.length-1]]){let x=new Q(new Ft(i,10,8),o);x.position.set(_[0],_[1],0),r.add(x)}}let c=1/0,l=-1/0,h=1/0,d=-1/0;n.flat().forEach(([u,y])=>{c=Math.min(c,u),l=Math.max(l,u),h=Math.min(h,y),d=Math.max(d,y)});let p=l-c+4,m=d-h+4,f=(c+l)/2,v=(h+d)/2,g=new Q(new Mt(p,m),new Qe({map:Mp(n.map(u=>u.map(([y,_])=>[y-f,_-v])),p,m,t),transparent:!0,blending:ai,depthWrite:!1,toneMapped:!1}));return g.position.set(f,v,-.06),r.add(g),r.position.set(...s),r.rotation.y=a,r.userData={core:o,glow:g,color:new We(e)},r}var $_=(n,e,t,i=64)=>Array.from({length:i+1},(s,a)=>[n+Math.cos(a/i*Math.PI*2)*t,e+Math.sin(a/i*Math.PI*2)*t]),q_=(n,e,t,i=8)=>{let s=[],a=[[n/2-t,e/2-t,0],[-n/2+t,e/2-t,1],[-n/2+t,-e/2+t,2],[n/2-t,-e/2+t,3]];for(let[r,o,c]of a)for(let l=0;l<=i;l++){let h=(c+l/i)*Math.PI/2;s.push([r+Math.cos(h)*t,o+Math.sin(h)*t])}return s.push(s[0]),s};function Xo(n,{base:e,blocks:t,frame:i,circle:s,maze:a,chevrons:r,trails:o,wall:c}){let l=new Ie;l.userData.isSet=!0,n.group.add(l);let h=new $t({color:1316650,roughness:.12,metalness:.2,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6}),d=new $t({color:855837,roughness:.22,metalness:.5,clearcoat:1,clearcoatRoughness:.1}),p=new Q(new en(...e.slice(0,3),3,.08),d);p.position.set(...e.slice(3)),p.receiveShadow=!0,l.add(p);let m=e[4]+e[1]/2,f=new Q(new Mt(c.w,c.h),new st({color:1053226,roughness:.9}));f.position.set(c.x,yt+c.h/2,c.z),l.add(f);for(let[U,z,D,k,F,V,O]of t){let j=new Q(new en(U,z,D,3,.06),h);j.position.set(k,m+z/2,F),j.castShadow=j.receiveShadow=!0,l.add(j);let ne=new Q(new Oe(U-.2,.06,.06),bp(V));ne.position.set(k,m+z-.03,F+D/2+.01);let ue=ne.clone();ue.position.y=m+.05,l.add(ne,ue);let ye=new Q(new Mt(U+5,5),new Qe({map:Mp([[[-U/2,0],[U/2,0]]],U+5,5,O,24),transparent:!0,opacity:.8,blending:ai,depthWrite:!1,toneMapped:!1}));ye.rotation.x=-Math.PI/2,ye.position.set(k,m+.01,F+D/2+.6),l.add(ye)}let v=[Go({lines:[q_(i.w,i.h,1.6)],color:16727509,css:"#ff3dd5",pos:i.pos,r:.11})];s&&v.push(Go({lines:[$_(0,0,s.r)],color:4057343,css:"#3de8ff",pos:s.pos})),a&&v.push(Go({lines:a.lines,color:9141247,css:"#8b7bff",pos:a.pos,r:.08})),r&&v.push(Go({lines:Array.from({length:r.n},(U,z)=>[[z*1.5-.6,1.2],[z*1.5+.6,0],[z*1.5-.6,-1.2]]),color:4057343,css:"#3de8ff",pos:r.pos,r:.1}));let g=(s||r).pos;v.forEach(U=>l.add(U));let u=new Vn(16727509,60,26,1.6);u.position.set(i.pos[0],i.pos[1]+2,i.pos[2]+3);let y=new Vn(4057343,40,22,1.6);y.position.set(g[0],g[1],g[2]+3),l.add(u,y);let _=160,x=new Float32Array(_*3);for(let U=0;U<_;U++)x.set([Be(-16,20),Be(0,18),Be(-4,6)],U*3);let R=new bt;R.setAttribute("position",new Jt(x,3));let E=new La(R,new Ws({size:.07,color:12174591,transparent:!0,opacity:.55,depthWrite:!1,blending:ai}));l.add(E);let w=[];if(o){let U=document.createElement("canvas");U.width=256,U.height=8;let z=U.getContext("2d"),D=z.createLinearGradient(0,0,256,0);D.addColorStop(0,"rgba(255,255,255,0)"),D.addColorStop(.85,"rgba(255,255,255,0.8)"),D.addColorStop(1,"rgba(255,255,255,1)"),z.fillStyle=D,z.fillRect(0,0,256,8);let k=new Dt(U),F=[16727509,4057343,16777215,9141247];for(let V=0;V<o.n;V++){let O=Be(5,14),j=new Q(new Mt(O,Be(.06,.16)),new Qe({map:k,color:F[V%F.length],transparent:!0,blending:ai,depthWrite:!1,toneMapped:!1}));j.userData={v:Be(18,42),len:O},j.position.set(Be(o.x0,o.x1),Be(o.y0,o.y1),o.z+Be(-.5,.5)),l.add(j),w.push(j)}}let S=0,M=3,b=0,P=[u,y];return{group:l,enter(){S=0,v.forEach(U=>{U.visible=!1})},update(U,z){if(f.visible=z,p.visible=z,P.forEach(D=>{D.visible=z}),E.visible=z,w.forEach(D=>{D.visible=z,z&&(D.position.x+=D.userData.v*U,D.position.x-D.userData.len/2>o.x1&&(D.position.x=o.x0-D.userData.len,D.position.y=Be(o.y0,o.y1)))}),!z){v.forEach(D=>{D.visible=!1});return}if(S+=U,v.forEach((D,k)=>{let F=S>.35+k*.35||S>3;D.visible=F&&!(S<.55+k*.35&&Math.sin(S*90)>0)}),E.rotation.y=Math.sin(S*.05)*.1,M-=U,M<0&&(b=.35,M=Be(4,9)),b>0){b-=U;let D=Math.sin(b*80)>.3;v[0].userData.glow.visible=!D,v[0].userData.core.color.copy(v[0].userData.color).multiplyScalar(D?.25:1),u.intensity=D?15:60}else v[0].userData.glow.visible=!0,v[0].userData.core.color.copy(v[0].userData.color),u.intensity=60}}}var Cu=null;function Y_(n,e){if(!Cu){let s=document.createElement("canvas");s.width=9.6*48,s.height=4.8*48;let a=s.getContext("2d");a.fillStyle="#c9c6c0",a.fillRect(0,0,s.width,s.height);for(let o=0;o<s.width*s.height/40;o++){let c=165+Math.random()*60;a.fillStyle=`rgba(${c},${c-2},${c-6},${Math.random()*.25})`,a.fillRect(Math.random()*s.width,Math.random()*s.height,1+Math.random()*2,1+Math.random()*2)}let r=48*1.2;for(let o=0;o<s.height;o+=r)a.fillStyle=`rgba(255,255,255,${.03+Math.random()*.04})`,a.fillRect(0,o+2,s.width,r-4),a.fillStyle="rgba(80,78,74,0.12)",a.fillRect(0,o,s.width,1);for(let[o,c]of[[2.4,2.4],[7.2,2.4]])a.beginPath(),a.arc(o*48,c*48,48*.09,0,7),a.fillStyle="rgba(70,68,64,0.35)",a.fill();Cu=s}let t=new Dt(Cu);return t.colorSpace=gt,t.wrapS=t.wrapT=un,t.repeat.set(n/9.6,e/4.8),t}function Z_(){let n=document.createElement("canvas");n.width=256,n.height=32;let e=n.getContext("2d");e.fillStyle="#f2c300",e.fillRect(0,0,256,32),e.fillStyle="#16171a";for(let i=-32;i<256;i+=32)e.beginPath(),e.moveTo(i,32),e.lineTo(i+16,32),e.lineTo(i+32,0),e.lineTo(i+16,0),e.fill();let t=new Dt(n);return t.colorSpace=gt,t.wrapS=un,t}function Ep(n,{base:e,plinths:t,pillar:i,frame:s,wall:a,laser:r}){let o=new Ie;o.userData.isSet=!0,n.group.add(o);let c=(O,j)=>new st({map:Y_(O,j),roughness:.95,metalness:0}),l=new st({color:3816770,roughness:.45,metalness:.75}),h=new st({color:10133672,roughness:.3,metalness:.9}),d=(O,j,ne,ue,ye)=>{let Se=new Q(O,j);return Se.position.set(ne,ue,ye),Se.castShadow=Se.receiveShadow=!0,o.add(Se),Se},[p,m,f,v,g,u]=e;d(new Oe(p,m,f),c(p,f),v,g,u);let y=g+m/2,_=Z_();_.repeat.x=p/1.6,d(new Mt(p,.3),new st({map:_,roughness:.7}),v,g,u+f/2+.005).castShadow=!1;let x=[];for(let[O,j,ne,ue,ye]of t){d(new Oe(O,j-.1,ne),c(O,j),ue,y+(j-.1)/2,ye),d(new Oe(O+.1,.1,ne+.1),h,ue,y+j-.05,ye);let Se=new Q(new Oe(.5,.08,.04),new Qe({color:13041469,toneMapped:!1}));Se.position.set(ue+O/2-.6,y+(j-.1)/2,ye+ne/2+.02),o.add(Se),x.push(Se)}{let[O,j,ne,ue,ye]=i;d(new Oe(O,j,ne),c(O,j),ue,y+j/2,ye)}let{x0:R,x1:E,z:w,h:S}=s,M=[];for(let O of[R,E])M.push(d(new Oe(.5,S,.5),l,O,yt+S/2,w)),M.push(d(new Oe(1.2,.12,1.2),l,O,yt+.06,w));M.push(d(new Oe(E-R+.5,.6,.5),l,(R+E)/2,yt+S-.3,w));let b=new st({color:1776671,roughness:.6});for(let[O,j,ne]of s.cables){let ue=new I(O,yt+S-.6,w),ye=new I(j,yt+S-.6,w),Se=ue.clone().lerp(ye,.5);Se.y-=ne,Se.z+=.3;let X=new Xs(ue,Se,ye);M.push(d(new Ys(X,40,.07,6,!1),b,0,0,0))}let P=c(a.w,a.h),U=new Q(new Mt(a.w,a.h),P);U.position.set(a.x,yt+a.h/2,a.z),U.receiveShadow=!0,o.add(U);let z=new _n({transparent:!0,depthWrite:!1,blending:ai,side:jt,uniforms:{uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uA;
      void main(){ float c = exp(-pow((vUv.x - 0.5) * 9.0, 2.0)); float v = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
        gl_FragColor = vec4(vec3(0.78, 1.0, 0.24) * (0.6 + c), c * v * uA * 0.55); }`}),D=new Q(new Mt(1.6,r.h),z),k=new Q(new Oe(.05,.02,f-.4),new Qe({color:13041469,toneMapped:!1,transparent:!0})),F=new Ie;D.position.y=y+r.h/2,D.position.z=1.2,k.position.y=y+.02,k.position.z=u,F.add(D,k),o.add(F);let V=0;return{group:o,enter(){V=0},update(O,j){if(U.visible=F.visible=j,M.forEach(X=>{X.visible=j}),!j)return;V+=O;let ne=(V-.8)%6.5,ue=V>.8&&ne<2.2,ye=ue?di(ne/2.2):0;F.position.x=r.x0+(r.x1-r.x0)*ye;let Se=ue?Math.min(1,ne*6,(2.2-ne)*6):0;z.uniforms.uA.value=Se,k.material.opacity=Se,x.forEach((X,de)=>{X.visible=Math.sin(V*3+de*1.7)>-.6})}}}function j_(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=e.createRadialGradient(256,256,40,256,256,300);t.addColorStop(0,"#1b2140"),t.addColorStop(1,"#070914"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let a=0;a<260;a++){e.fillStyle=`rgba(255,255,255,${.3+Math.random()*.7})`;let r=Math.random()<.08?1.6:.8;e.beginPath(),e.arc(Math.random()*512,Math.random()*512,r,0,7),e.fill()}let i=e.createRadialGradient(290,280,10,320,310,120);i.addColorStop(0,"#ffb26b"),i.addColorStop(.6,"#e8590c"),i.addColorStop(1,"#7a2a06"),e.save(),e.translate(320,310),e.rotate(-.35),e.strokeStyle="rgba(255,214,170,0.75)",e.lineWidth=9,e.beginPath(),e.ellipse(0,0,190,44,0,Math.PI,Math.PI*2),e.stroke(),e.restore(),e.fillStyle=i,e.beginPath(),e.arc(320,310,112,0,7),e.fill(),e.save(),e.translate(320,310),e.rotate(-.35),e.strokeStyle="rgba(255,214,170,0.85)",e.lineWidth=9,e.beginPath(),e.ellipse(0,0,190,44,0,0,Math.PI),e.stroke(),e.restore();let s=new Dt(n);return s.colorSpace=gt,s}function Sp(n,{platform:e,arch:t,porthole:i,egg:s,lamps:a}){let r=new Ie;r.userData.isSet=!0,n.group.add(r);let o=new $t({color:16249836,roughness:.18,clearcoat:1,clearcoatRoughness:.08}),c=new $t({color:15227148,roughness:.3,clearcoat:.8}),l=new $t({color:1013358,roughness:.35,clearcoat:.6}),h=(O,j,ne,ue,ye,Se=r)=>{let X=new Q(O,j);return X.position.set(ne,ue,ye),X.castShadow=X.receiveShadow=!0,Se.add(X),X},{r:d,x:p,z:m,sz:f,top:v}=e,g=v-yt;h(new nt(d,d,g,128),o,p,yt+g/2,m).scale.z=f,h(new nt(d+.04,d+.04,.22,128),c,p,yt+g*.42,m).scale.z=f,h(new nt(d-1.2,d-1.2,.03,128),new $t({color:16777215,roughness:.1,clearcoat:1}),p,v+.015,m).scale.z=f;let u=new Ie;r.add(u);let y=h(new bn(t.r,.75,32,128,Math.PI),o,t.x,v,t.z,u),_=h(new bn(t.r-.95,.16,16,128,Math.PI),c,t.x,v,t.z+.1,u);for(let O of[-1,1])h(new nt(1.1,1.3,.5,48),o,t.x+O*t.r,v+.25,t.z,u);let x=new Ie;x.position.set(t.x,v+t.r,t.z),u.add(x);let R=h(new Ft(.55,32,20),l,2.4,0,0,x),E=h(new bn(2.4,.03,8,96),new Qe({color:13221806}),0,0,0,x);E.rotation.x=Math.PI/2,x.rotation.x=.35;let w=new Ie;w.position.set(...i.pos),u.add(w);let S=new Q(new Pi(i.r,64),new Qe({map:j_(),toneMapped:!1}));w.add(S),h(new bn(i.r+.25,.5,24,96),o,0,0,.05,w),h(new bn(i.r-.12,.08,12,96),c,0,0,.2,w);for(let O=0;O<8;O++){let j=h(new Ft(.13,12,8),new st({color:12106948,metalness:.9,roughness:.3}),0,0,.5,w);j.position.x=Math.cos(O/8*Math.PI*2)*(i.r+.25),j.position.y=Math.sin(O/8*Math.PI*2)*(i.r+.25)}let M=new Ie;M.position.set(...s.pos),M.rotation.y=s.ry,u.add(M);let b=new Ft(s.r,64,40,Math.PI*.25,Math.PI*1.5,0,Math.PI*.78),P=new Q(b,new $t({color:16249836,roughness:.18,clearcoat:1,side:Bn})),U=new Q(b,new $t({color:15227148,roughness:.6,side:Xt}));U.scale.setScalar(.995);for(let O of[P,U])O.scale.y=1.2,O.position.y=s.r*1.05,O.rotation.y=Math.PI/2,O.castShadow=!0,M.add(O);h(new nt(s.r*.55,s.r*.6,.12,48),o,0,.06,0,M);let z=h(new Ft(s.r*.7,32,16,0,Math.PI*2,Math.PI*.5,Math.PI*.5),c,0,s.r*.85,.1,M);z.scale.y=.35;let D=[],k=a.n;for(let O=0;O<k;O++){let j=Math.PI/2+(O-(k-1)/2)*a.step,ne=new Qe({color:O%3===1?3003583:16747069,toneMapped:!1}),ue=new Q(new Ft(.17,16,10),ne);ue.position.set(p+Math.cos(j)*d,yt+g*.72,m+Math.sin(j)*d*f),r.add(ue),D.push([ne,ne.color.clone()])}let F=0,V=1;return{group:r,enter(){V=0},update(O,j){if(u.visible=j,!j)return;F+=O,V=Math.min(1,V+O/1.1);let ne=di(V);y.rotation.x=_.rotation.x=(1-ne)*-Math.PI/2,x.visible=ne>.98,x.rotation.y=F*.6,R.rotation.y=F,M.rotation.y=s.ry+Math.sin(F*.4)*.12,D.forEach(([ue,ye],Se)=>{let X=Math.floor(F*4)%k===Se||Math.sin(F*1.3+Se)>.6;ue.color.copy(ye).multiplyScalar(X?1.2:.35)})}}}function Qa(n,e,t=2.2){n.computeVertexNormals();let i=n.attributes.position,s=n.attributes.normal;for(let a=0;a<i.count;a++){let r=i.getX(a),o=i.getY(a),c=i.getZ(a),l=e*(Math.sin(r*t+1.3)+Math.sin(o*t*1.3+.4)+Math.sin(c*t*.9+2.1)+Math.sin((r+c)*t*2.1))/4;i.setXYZ(a,r+s.getX(a)*l,o+s.getY(a)*l,c+s.getZ(a)*l)}return n.computeVertexNormals(),n}var J_=(n,e=64)=>new Oa(n.map(([t,i])=>new ce(t,i)),e),K_={vase:[[.01,0],[.9,0],[1.2,.5],[1.35,1.6],[1,2.8],[.55,3.4],[.5,3.9],[.7,4.2],[.62,4.25],[.42,3.9],[.01,3.9]],bowl:[[.01,0],[.7,0],[1.4,.4],[1.9,1.1],[2,1.3],[1.85,1.3],[1.3,.75],[.01,.6]],bottle:[[.01,0],[1,0],[1.25,.6],[1.25,2.2],[.9,2.8],[.35,3.3],[.3,4.6],[.45,4.8],[.25,4.8],[.01,4.6]],jar:[[.01,0],[.8,0],[1.1,.4],[1.15,1.3],[.85,1.8],[.9,2],[.7,2],[.01,1.9]]};function wp(n,{base:e,pedestal:t,pots:i,arches:s,sun:a,wall:r,pebbles:o}){let c=new Ie;c.userData.isSet=!0,n.group.add(c);let l=S=>new st({color:S,roughness:.95,metalness:0}),h=(S,M,b,P,U,z=c)=>{let D=new Q(S,M);return D.position.set(b,P,U),D.castShadow=D.receiveShadow=!0,z.add(D),D},[d,p,m,f,v,g]=e;h(Qa(new en(d,p,m,6,.18),.05,.8),l(15127227),f,v,g);let u=v+p/2;{let[S,M,b,P]=t;h(Qa(new nt(S,S*1.06,M,72,8),.07,1.6),l(13136207),b,u+M/2,P)}let y=null;for(let{k:S,s:M,x:b,z:P,c:U,spin:z}of i){let D=Qa(J_(K_[S]),.03,3);z?(y=new Ie,y.position.set(b,u,P),c.add(y),h(new nt(1.6*M,1.7*M,.25,48),l(9067068),0,.125,0,y),h(D,l(U),0,.25,0,y).scale.setScalar(M)):h(D,l(U),b,u,P).scale.setScalar(M)}for(let[S,M,b,P]of o)h(Qa(new Ft(b,32,20),b*.12,3),l(P),S,u+b*.35,M).scale.y=.55;let _=new Ie;c.add(_);let x=new Q(new Mt(r.w,r.h),new st({color:16116702,emissive:3811868,roughness:1}));x.position.set(r.x,yt+r.h/2,r.z),x.receiveShadow=!0,_.add(x);for(let{x:S,z:M,w:b,h:P,t:U,c:z}of s){let D=new Qt;D.moveTo(-b/2,0),D.lineTo(-b/2,P-b/2),D.absarc(0,P-b/2,b/2,Math.PI,0,!0),D.lineTo(b/2,0),D.lineTo(b/2-U,0),D.lineTo(b/2-U,P-b/2),D.absarc(0,P-b/2,b/2-U,0,Math.PI,!1),D.lineTo(-b/2+U,0);let k=new Gn(D,{depth:1.2,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:48});h(k,l(z),S,u,M-.6,_)}let R=h(Qa(new nt(a.r,a.r,.5,72,2),.05,1.5),l(14263131),a.pos[0],a.pos[1],a.pos[2],_);R.rotation.x=Math.PI/2;let E=0,w=1;return{group:c,enter(){w=0},update(S,M){_.visible=M,M&&(E+=S,w=Math.min(1,w+S/1.6),R.position.y=a.pos[1]-(1-di(w))*6,y&&(y.rotation.y=E*1.4))}}}function Pu(n,e,t=16,i=3.2,s=256){let a=document.createElement("canvas");a.width=a.height=s;let r=a.getContext("2d");r.fillStyle=n,r.fillRect(0,0,s,s),r.fillStyle=e;for(let c=0;c<s;c+=t)for(let l=0;l<s;l+=t){let h=c/t%2?t/2:0;r.beginPath(),r.arc(l+h,c,i,0,7),r.fill(),h&&(r.beginPath(),r.arc(l+h-s,c,i,0,7),r.fill())}let o=new Dt(a);return o.colorSpace=gt,o.wrapS=o.wrapT=un,o}function Q_(n,e,t=28){let i=document.createElement("canvas");i.width=i.height=512;let s=i.getContext("2d");s.fillStyle=n,s.fillRect(0,0,512,512),s.fillStyle=e;for(let r=0;r<t;r++){let o=r/t*Math.PI*2,c=o+Math.PI/t;s.beginPath(),s.moveTo(256,300),s.lineTo(256+Math.cos(o)*800,300+Math.sin(o)*800),s.lineTo(256+Math.cos(c)*800,300+Math.sin(c)*800),s.fill()}let a=new Dt(i);return a.colorSpace=gt,a}function xp(n,e="#e63946",t="#ffd23f"){let i=document.createElement("canvas");i.width=512,i.height=384;let s=i.getContext("2d"),a=(c,l,h)=>{s.beginPath();for(let d=0;d<=h*2;d++){let p=d/(h*2)*Math.PI*2,m=d%2?c*(.55+Math.random()*.15):c;s.lineTo(256+Math.cos(p)*m*1.35,192+Math.sin(p)*m)}s.closePath()};a(180,0,13),s.fillStyle=e,s.fill(),s.lineWidth=12,s.strokeStyle="#111",s.stroke(),s.save(),s.scale(.78,.78),s.translate(72,54),a(170,0,11),s.fillStyle=t,s.fill(),s.restore();let r=120;do s.font=`italic 900 ${r}px "Space Grotesk", Impact, sans-serif`,r-=6;while(s.measureText(n).width>360&&r>50);s.textAlign="center",s.textBaseline="middle",s.lineWidth=14,s.strokeStyle="#111",s.lineJoin="round",s.save(),s.translate(256,196),s.rotate(-.12),s.strokeText(n,0,0),s.fillStyle="#fff",s.fillText(n,0,0),s.restore();let o=new Dt(i);return o.colorSpace=gt,o}function Tp(n,{slab:e,wall:t,panels:i,burst:s}){let a=new Ie;a.userData.isSet=!0,n.group.add(a);let r=new Qe({color:1118481}),[o,c,l,h,d,p]=e,m=Pu("#ffd23f","#f4a300",16,3.6);m.repeat.set(o/3,l/3);let f=new Q(new Oe(o,c,l),[r,r,new Eo({map:m}),r,r,r]);f.position.set(h,d,p),f.receiveShadow=!0,a.add(f);let v=new Ie;a.add(v);let g=Pu("#fff6db","#f3d98a",14,2.4);g.repeat.set(t.w/4,t.h/4);let u=new Q(new Mt(t.w,t.h),new Qe({map:g,toneMapped:!1}));u.position.set(t.x,yt+t.h/2,t.z),v.add(u);for(let[w,S,M,b,P,U,z]of i){let D;P==="burst"?(D=Q_(U,z),D.center.set(.5,.41),D.userData.burst=!0):(D=Pu(U,z,16,4.2),D.repeat.set(w/3,S/3));let k=new Q(new Mt(w,S),new Qe({map:D,toneMapped:!1}));k.position.set(M,b,t.z+.05),v.add(k);for(let[F,V,O,j]of[[w+.5,.25,0,S/2],[w+.5,.25,0,-S/2],[.25,S,w/2,0],[.25,S,-w/2,0]]){let ne=new Q(new Oe(F,V,.1),r);ne.position.set(M+O,b+j,t.z+.1),v.add(ne)}}let y=new Q(new Mt(s.w,s.w*.75),new Qe({map:xp(s.word),transparent:!0,depthWrite:!1,toneMapped:!1}));y.position.set(...s.pos),y.visible=!1,y.renderOrder=5,a.add(y);let _=v.children.filter(w=>w.material?.map?.userData?.burst),x={},R=-1,E=0;return{group:a,pop(w,S,M){if(w){let b=`${w}|${S}|${M}`;x[b]??=xp(w,S,M),y.material.map=x[b]}R=0,y.visible=!0,y.rotation.z=Be(-.2,.2)},update(w,S){if(v.visible=S,E+=w,_.forEach(M=>{M.material.map.rotation=E*.05}),R>=0){R+=w;let M=R<.18?di(R/.18)*1.2:R<.3?1.2-(R-.18)/.12*.2:1;y.scale.setScalar(Math.max(.01,M)),y.material.opacity=R>.9?Math.max(0,1-(R-.9)/.3):1,R>1.2&&(R=-1,y.visible=!1)}}}}function $n(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let a=new Dt(s);return a.colorSpace=gt,i&&(a.wrapS=a.wrapT=un,a.repeat.set(...i)),a.anisotropy=8,a}function Ap(n,{slab:e,wall:t,covers:i,built:s,ramp:a,targets:r}){let o=new Ie;o.userData.isSet=!0,n.group.add(o);let c=(N,A=.7,ee=0)=>new st({color:N,roughness:A,metalness:ee}),[l,h,d,p,m,f]=e,v=$n(256,256,(N,A)=>{N.fillStyle="#d9e2ee",N.fillRect(0,0,A,A),N.fillStyle="#e4ebf4",N.fillRect(0,0,A/2,A/2),N.fillRect(A/2,A/2,A/2,A/2),N.strokeStyle="#ffffff",N.lineWidth=4,N.strokeRect(2,2,A-4,A-4),N.strokeStyle="rgba(120, 140, 170, 0.25)",N.lineWidth=2,N.beginPath(),N.moveTo(A/2,0),N.lineTo(A/2,A),N.moveTo(0,A/2),N.lineTo(A,A/2),N.stroke()},[l/4,d/4]),g=c(5991300),u=new Q(new Oe(l,h,d),[g,g,new st({map:v,roughness:.8}),g,g,g]);u.position.set(p,m,f),u.receiveShadow=!0,o.add(u);let y=$n(128,16,(N,A,ee)=>{for(let q=0;q<A;q+=32)N.fillStyle="#ff8a3d",N.fillRect(q,0,16,ee),N.fillStyle="#ffffff",N.fillRect(q+16,0,16,ee)},[l/2,1]),_=new Q(new Oe(l,.06,.35),new st({map:y,roughness:.6}));_.position.set(p,m+h/2+.03,f+d/2-.25),o.add(_);for(let[N,A,ee,q,he,re,Te=0]of i){let be=new Q(new en(N,A,ee,3,.12),c(re,.55));be.position.set(q,yt+A/2,he),be.rotation.y=Te,be.castShadow=be.receiveShadow=!0,o.add(be)}let x=new Ie;o.add(x);let R=$n(256,256,(N,A)=>{N.fillStyle="#c9d7ea",N.fillRect(0,0,A,A),N.fillStyle="#d6e2f1",N.fillRect(8,8,A-16,A-16),N.fillStyle="rgba(255, 255, 255, 0.5)",N.fillRect(8,8,A-16,10)},[t.w/4.2,1]),E=new Q(new Mt(t.w,t.h),new st({map:R,roughness:.9}));E.position.set(t.x,yt+t.h/2,t.z),x.add(E);let w=$n(1024,512,(N,A,ee)=>{let q=N.createLinearGradient(0,0,0,ee);q.addColorStop(0,"#5fb4f5"),q.addColorStop(.55,"#a5d8fc"),q.addColorStop(.8,"#dff0fe"),q.addColorStop(1,"#eef7ff"),N.fillStyle=q,N.fillRect(0,0,A,ee),N.fillStyle="rgba(255, 255, 255, 0.85)";for(let[he,re,Te]of[[140,150,40],[190,140,55],[245,155,38],[620,110,34],[665,100,48],[712,114,32],[880,190,30],[915,182,40]])N.beginPath(),N.arc(he,re,Te,0,7),N.fill();for(let[he,re,Te,be]of[[180,470,330,"#9fd9a8"],[560,490,400,"#8fd19c"],[900,475,300,"#a6dcae"]])N.fillStyle=be,N.beginPath(),N.ellipse(he,re,Te,70,0,0,7),N.fill()}),S=new Qe({map:w,fog:!1,toneMapped:!1}),M=new Q(new Mt(150,46),S);M.position.set(t.x,yt+13,t.z-12),x.add(M);let b=new Q(new Oe(t.w,.3,.5),c(16777215,.5));b.position.set(t.x,yt+t.h+.15,t.z+.1),x.add(b);let P=$n(128,128,(N,A)=>{N.fillStyle="#e0a96d",N.fillRect(0,0,A,A),N.strokeStyle="#c98d52",N.lineWidth=3;for(let ee=16;ee<A;ee+=32)N.beginPath(),N.moveTo(0,ee),N.lineTo(A,ee),N.stroke();N.strokeStyle="#a8703b",N.lineWidth=10,N.strokeRect(5,5,A-10,A-10)}),U=new st({map:P,roughness:.8}),[z,D,k,F,V,O]=s,j=new Ie;for(let N=0;N<k;N++)for(let A=0;A<F;A++){let ee=new Q(new Oe(V-.06,V-.06,.35),U);ee.position.set((N-(k-1)/2)*V,V/2+A*V,0),ee.castShadow=!0,j.add(ee)}j.position.set(z,yt,D),j.rotation.y=O,x.add(j);let[ne,ue,ye,Se,X,de]=a,Pe=new Qt([new ce(0,0),new ce(X,0),new ce(X,Se)]),me=new Gn(Pe,{depth:ye,bevelEnabled:!1});me.translate(-X/2,0,-ye/2);let fe=new Q(me,U);fe.position.set(ne,yt,ue),fe.rotation.y=de,fe.castShadow=!0,x.add(fe);let ge=$n(256,256,(N,A)=>{let ee=A/2;["#ff4d5a","#ffffff","#ff4d5a","#ffffff","#ff4d5a"].forEach((q,he)=>{N.fillStyle=q,N.beginPath(),N.arc(ee,ee,ee-he*25,0,7),N.fill()})}),Ae=c(3818070,.5,.3),Ge=r.map(([N,A,ee],q)=>{let he=new Ie,re=new Q(new nt(.09,.09,ee,10),Ae);re.position.y=ee/2;let Te=new Q(new nt(.8,.8,.12,40),[c(16777215,.6),new st({map:ge,roughness:.6}),c(15658734,.6)]);Te.rotation.x=Math.PI/2,Te.position.y=ee+.6,Te.castShadow=!0,he.add(re,Te);let be=new Q(new Oe(1,.25,.7),Ae);return be.position.set(N,yt+.125,A),x.add(be),he.position.set(N,yt+.25,A),he.userData.phase=q*1.7,x.add(he),he}),ie=0;return{group:o,enter(){ie=0},update(N,A){x.visible=A,ie+=N,Ge.forEach(ee=>{let q=(ie+ee.userData.phase)%5.2,he=q<.25?di(q/.25):q<1.6?1:q<2.1?1-di((q-1.6)/.5):0;ee.rotation.x=-he*1.45})}}}function er(n,e,t=0){let i=n/2,s=new Qt;s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i),s.absarc(0,e-i,i,0,Math.PI,!1),s.lineTo(-i,0);let a=t?new Gn(s,{depth:t,bevelEnabled:!1,curveSegments:32}):new qs(s,32),r=a.attributes.position,o=a.attributes.uv;for(let c=0;c<r.count;c++)o.setXY(c,(r.getX(c)+i)/n,r.getY(c)/e);return a}function Rp(n,{slab:e,xs:t,z:i,w:s,h:a}){let r=new Ie;r.userData.isSet=!0,n.group.add(r);let o=(E,w=.7,S=0)=>new st({color:E,roughness:w,metalness:S}),[c,l,h,d,p,m]=e,f=new Q(new Oe(c,l,h),o(15328733,.85));f.position.set(d,p,m),f.receiveShadow=!0,r.add(f);let v=[7049144,3126760,5980118,16743001],g=new Q(new Oe(t[3]-t[0]+4,.04,.08),o(2830136,.5));g.position.set((t[0]+t[3])/2,p+l/2+.02,m+h/2-.9),r.add(g),t.forEach((E,w)=>{let S=new Q(new nt(.22,.22,.08,28),o(v[w],.4));S.position.set(E,p+l/2+.04,m+h/2-.9),r.add(S)});let u=new Ie;r.add(u);let y=[],_=E=>{let w=new Ie;return w.position.set(t[E],0,i),u.add(w),y.push(w),w};{let E=_(0),w=$n(256,512,(D,k,F)=>{D.fillStyle="#5a3a22",D.fillRect(0,0,k,F);for(let V=0;V<140;V++){D.strokeStyle=`rgba(${Math.random()<.5?"30,16,6":"140,95,55"},${.15+Math.random()*.25})`,D.lineWidth=1+Math.random()*3,D.beginPath();let O=Math.random()*F;D.moveTo(0,O),D.bezierCurveTo(k*.3,O+Be(-20,20),k*.6,O+Be(-20,20),k,O+Be(-10,10)),D.stroke()}}),S=new Q(er(s+.7,a+.35,.35),new st({map:w,roughness:.45,metalness:.05}));S.position.set(0,0,-.4),S.castShadow=S.receiveShadow=!0;let M=$n(512,512,(D,k,F)=>{D.fillStyle="#7f8899",D.fillRect(0,0,k,F);for(let O=0;O<F;O+=2)D.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.09})`,D.fillRect(0,O,k,1);for(let O=0;O<k;O+=2)D.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.07})`,D.fillRect(O,0,1,F);D.strokeStyle="rgba(235, 228, 210, 0.85)",D.lineWidth=4,D.setLineDash([14,10]);let V=k/2-18;D.beginPath(),D.moveTo(18,F),D.lineTo(18,F-F*.8),D.stroke(),D.beginPath(),D.moveTo(k-18,F),D.lineTo(k-18,F-F*.8),D.stroke()}),b=new Q(er(s,a),new st({map:M,roughness:.95}));b.position.z=-.03,b.receiveShadow=!0;let P=new Q(new Ft(.55,40,28),new $t({color:4034528,roughness:.08,clearcoat:1,clearcoatRoughness:.03,sheen:.4}));P.position.set(0,14.1,.35),P.scale.z=.6,P.castShadow=!0;let U=new Q(new bn(.66,.12,18,56),o(14212580,.15,1));U.position.set(0,14.1,.3);let z=new Q(new Pi(.3,32),new Qe({color:16777215,transparent:!0,opacity:.55}));z.scale.set(1.3,.6,1),z.position.set(0,14.4,.72),E.add(S,b,P,U,z),E.userData.anim=D=>{P.material.color.setHSL(.58,.7,.5+.06*Math.sin(D*2))}}{let E=_(1),w=$n(512,1424,(b,P,U)=>{b.fillStyle="#2fb5e8",b.fillRect(0,0,P,U),b.save(),b.beginPath(),b.rect(0,0,P,U),b.clip(),b.fillStyle="#239fd0",b.beginPath(),b.moveTo(185,221),b.lineTo(327,79),b.lineTo(1027,779),b.lineTo(885,921),b.closePath(),b.fill(),b.restore(),b.fillStyle="#ffffff",b.beginPath(),b.arc(256,150,100,0,7),b.fill(),b.fillStyle="#2fb5e8",b.fillRect(206,125,100,16),b.fillRect(206,160,70,16)}),S=new Q(er(s,a),new Qe({map:w,toneMapped:!1}));S.position.z=-.03;let M=[[16777215,.35,-1.9,13],[16765503,.5,2,13.4],[16735870,.3,-1.3,15.4]].map(([b,P,U,z])=>{let D=new Q(new Pi(P,40),new Qe({color:b,toneMapped:!1}));return D.position.set(U,z,.05),D.userData.y=z,E.add(D),D});E.add(S),E.userData.anim=b=>M.forEach((P,U)=>{P.position.y=P.userData.y+Math.sin(b*.8+U*2)*.25})}{let E=_(2),w=new Q(er(s,a),o(15658734,.95));w.position.z=-.03,w.receiveShadow=!0;let S=(U,z,D,k,F,V)=>{let O=new Q(new en(U,z,.06,2,.03),o(V,.9));return O.position.set(D,k,F),O.castShadow=O.receiveShadow=!0,O.userData.z=F,E.add(O),O},M=[S(4.6,1.5,0,12.9,.25,4149685),S(2.6,1,-.8,15,.4,16777215),S(1.3,.5,1.2,12.9,.55,16777215)],b=new Q(new nt(.55,.55,.14,40),o(16728193,.6));b.rotation.x=Math.PI/2,b.position.set(1.5,15,.9),b.castShadow=!0;let P=new Ie;P.add(new Q(new Oe(.5,.09,.02),o(16777215,.6)),new Q(new Oe(.09,.5,.02),o(16777215,.6))),P.position.set(1.5,15,.98),E.add(w,b,P),E.userData.anim=U=>M.forEach((z,D)=>{z.position.z=z.userData.z+(Math.sin(U*.9+D*1.7)*.5+.5)*.35})}{let E=_(3),w=$n(512,1024,(U,z,D)=>{U.fillStyle="#ffb26b",U.fillRect(0,0,z,D);for(let[k,F,V,O]of[[120,160,380,"rgba(255,94,126,0.9)"],[420,420,420,"rgba(124,92,255,0.85)"],[140,760,400,"rgba(47,181,232,0.85)"],[430,960,340,"rgba(255,210,63,0.9)"]]){let j=U.createRadialGradient(k,F,0,k,F,V);j.addColorStop(0,O),j.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=j,U.fillRect(0,0,z,D)}});w.wrapS=un;let S=new Q(er(s,a),new Qe({map:w,toneMapped:!1}));S.position.z=-.03;let M=new $t({color:16777215,transmission:1,thickness:.8,roughness:.12,ior:1.45,clearcoat:1,clearcoatRoughness:.05}),b=[[en,[3,1,.5,4,.45],-.4,13,.9],[en,[1.2,1.2,.5,4,.45],1.3,15,.9]].map(([U,z,D,k,F])=>{let V=new Q(new U(...z),M);return V.position.set(D,k,F),V.userData.y=k,E.add(V),V}),P=new Q(new Ft(.6,40,28),M);P.scale.z=.45,P.position.set(-1.1,15.1,.9),P.userData.y=15.1,b.push(P),E.add(S,P),E.userData.anim=U=>{w.offset.x=U*.02%1,b.forEach((z,D)=>{z.position.y=z.userData.y+Math.sin(U*.7+D*2.1)*.18,z.rotation.z=Math.sin(U*.5+D)*.05})}}let x=0,R=1;return{group:r,enter(){R=0},update(E,w){u.visible=w,x+=E,R<1&&(R=Math.min(1,R+E/1.6)),y.forEach((S,M)=>{let b=Math.min(1,Math.max(0,(R-M*.14)/.5));S.scale.y=Math.max(.001,di(b)),S.userData.anim?.(x)})}}}var Li={start:{short:"Start",layout:"hero",hero:{kicker:"Design de interfe\u021Be \xB7 2026",title:'Psihologia<br><span class="grad">interfe\u021Belor</span>',sub:"Cum ne influen\u021Beaz\u0103 designul unei aplica\u021Bii ce ap\u0103s\u0103m \u0219i ce alegem.",buttons:[{label:"\xCEncepe \u2192",go:"next",primary:!0}],hint:""}},fitts:{short:"Fitts",layout:"panel",panel:{kicker:"01 \xB7 Legea lui Fitts",title:"Legea lui Fitts",line:"Un buton mare \u0219i aproape de deget se apas\u0103 mai repede dec\xE2t unul mic \u0219i departe.",hook:"De ce \u201ECump\u0103r\u0103\u201D e mare \u0219i \u201EDezabonare\u201D e mic?",lead:"<b>Paul Fitts, 1954:</b> timpul p\xE2n\u0103 ajungi la o \u021Bint\u0103 cre\u0219te cu distan\u021Ba \u0219i scade cu m\u0103rimea ei.",bullets:["<b>Formula:</b> dificultate = log\u2082(distan\u021B\u0103 / l\u0103\u021Bime + 1). Dublezi butonul, scazi dificultatea.","<b>Pe telefon:</b> Apple recomand\u0103 \u021Binte de minim <b>44 \xD7 44 px</b>, c\xE2t v\xE2rful unui deget.","<b>Col\u021Burile ecranului</b> sunt \u201Einfinit de mari\u201D: mouse-ul se opre\u0219te acolo singur (Start, meniul de pe Mac).","<b>Folosit\u0103 \u0219i \xEEn avantajul companiilor:</b> butonul pe care \xEEl vor ele e mare \u0219i aproape, iar cel pe care \xEEl cau\u021Bi tu (dezabonare, refuz) e mic \u0219i departe."],code:`/* Butonul pe care compania VREA s\u0103-l ape\u0219i */
.cumpara {
  font-size: 22px;
  padding: 18px 40px;   /* \u021Bint\u0103 mare */
  min-height: 56px;
}

/* Butonul pe care NU vrea s\u0103-l ape\u0219i */
.dezabonare {
  font-size: 11px;
  min-height: 12px;     /* minim recomandat: 44px */
}`,lang:"css",codeTitle:"magazin.css",note:"\xCEncearc\u0103 \xEEn demo: scrie 44px la min-height \u0219i vezi c\xE2t de u\u0219or devine."}},hick:{short:"Hick",layout:"panel",panel:{kicker:"02 \xB7 Legea lui Hick",title:"Legea lui Hick",line:"Cu c\xE2t ai mai multe op\u021Biuni, cu at\xE2t \xEE\u021Bi ia mai mult s\u0103 alegi una.",hook:"C\xE2t sta\u021Bi s\u0103 alege\u021Bi un film pe Netflix?",lead:"<b>Hick \u0219i Hyman, 1952:</b> timpul de decizie cre\u0219te cu logaritmul num\u0103rului de op\u021Biuni.",bullets:["<b>Formula:</b> timp \u2248 log\u2082(n + 1). 3 op\u021Biuni \u2192 2; 24 de op\u021Biuni \u2192 4,6.","<b>Nu cre\u0219te liniar:</b> la de 8 ori mai multe op\u021Biuni, timpul cre\u0219te \u201Edoar\u201D de 2,3 ori. Diferen\u021Ba tot se simte.","<b>Solu\u021Bia:</b> grupezi pe categorii, ascunzi ce e rar folosit, pui o recomandare \xEEn fa\u021B\u0103.","<b>Exemple:</b> r\xE2ndurile pe genuri de la Netflix, meniul scurt de la fast-food, set\u0103rile \u201EAvansat\u201D."],code:`<!-- 24 de filme la r\xE2nd: greu de ales -->
<select>
  <option>Film 1</option>
  <option>Film 2</option>
  <!-- ... \xEEnc\u0103 22 -->
</select>

<!-- Acelea\u0219i filme, pe categorii -->
<select>
  <optgroup label="Comedie">
    <option>Film 1</option>
    <option>Film 2</option>
  </optgroup>
  <optgroup label="Horror">
    <option>Film 7</option>
  </optgroup>
</select>`,lang:"html",codeTitle:"filme.html"}},fpattern:{short:"Citim \xEEn F",layout:"panel",panel:{kicker:"03 \xB7 Tiparul F (F-pattern)",title:"Cum citim o pagin\u0103 pe ecran",line:"De obicei citim primul r\xE2nd, o parte din al doilea, apoi doar \xEEnceputul r\xE2ndurilor. Zonele citite formeaz\u0103 un fel de liter\u0103 F.",hook:"A\u021Bi citit tot ultimul articol pe care l-a\u021Bi deschis?",lead:"<b>Nielsen Norman Group, 2006:</b> studii de eye-tracking pe sute de oameni. Pe paginile cu text compact, privirea face un F.",bullets:["<b>Primele cuvinte din r\xE2nd</b> sunt citite cel mai des. Restul r\xE2ndului, mult mai rar.","<b>F-ul e un semn r\u0103u:</b> \xEEnseamn\u0103 c\u0103 pagina e greu de scanat, nu c\u0103 a\u0219a trebuie s\u0103 fie.","<b>Repararea:</b> titlu clar, subtitluri, liste, cuvinte-cheie \xEEngro\u0219ate la \xEEnceput de r\xE2nd.","<b>Pentru jurnalism:</b> ideea principal\u0103 \xEEn titlu \u0219i \xEEn primul paragraf (piramida inversat\u0103)."],code:`<!-- Ideea principal\u0103: sus, \xEEn primele cuvinte -->
<h1>Biblioteca e deschis\u0103 \u0219i s\xE2mb\u0103ta</h1>
<p><b>Pe scurt:</b> program nou din martie.</p>

<!-- Subtitlurile ofer\u0103 \u201Epuncte de aterizare\u201D -->
<h2>Program</h2>
<ul>
  <li><b>Luni\u2013vineri:</b> 8\u201320</li>
  <li><b>S\xE2mb\u0103t\u0103:</b> 10\u201314</li>
</ul>`,lang:"html",codeTitle:"articol.html"}},dark:{short:"Dark patterns",layout:"panel",panel:{kicker:"04 \xB7 Dark patterns",title:"Dark patterns",line:"Trucuri de design care te \xEEmping s\u0103 faci ce vrea compania. De exemplu, te abonezi dintr-un click, dar te dezabonezi \xEEn mai mul\u021Bi pa\u0219i.",hook:"A\u021Bi \xEEncercat s\u0103 anula\u021Bi un abonament?",lead:"<b>Dark patterns</b> (Harry Brignull, 2010): interfe\u021Be construite ca s\u0103 te fac\u0103 s\u0103 alegi ce vrea compania, nu ce vrei tu.",bullets:["<b>Roach motel:</b> intri u\u0219or, ie\u0219i greu. FTC a dat \xEEn judecat\u0103 Amazon (2023) pentru anularea Prime; intern, procesul de anulare se numea \u201EIliad\u201D. \xCEn 2025, Amazon a pl\u0103tit 2,5 miliarde $ ca s\u0103 \xEEnchid\u0103 cazul.","<b>Confirmshaming:</b> \u201ENu, mul\u021Bumesc, nu vreau s\u0103 economisesc.\u201D","<b>Bannerul de cookies:</b> \u201EAccept\u201D mare \u0219i colorat, \u201ERefuz\u201D ascuns. \xCEn 2022, CNIL (Fran\u021Ba) a amendat Google \u0219i Facebook pentru c\u0103 refuzul era mai greu dec\xE2t acceptul.","<b>\xCEn UE:</b> Digital Services Act (art. 25) interzice platformelor interfe\u021Bele \xEEn\u0219el\u0103toare."],code:`/* Bannerul \u201Edark pattern\u201D */
.accept {
  background: #e84a27;
  font-size: 18px;
  padding: 16px 48px;     /* mare \u0219i aproape */
}
.refuz {
  background: none;
  font-size: 11px;
  color: #c9c4b9;         /* gri pe alb: abia se vede */
}

/* Varianta corect\u0103: aceea\u0219i greutate */
.accept, .refuz {
  font-size: 16px;
  padding: 14px 32px;
  background: #262930;
  color: #fff;
}`,lang:"css",codeTitle:"cookies.css"}},feed:{short:"Doomscrolling",layout:"panel",panel:{kicker:"05 \xB7 Doomscrolling",title:"Doomscrolling",line:"Feed-ul nu se termin\u0103 niciodat\u0103 (scroll infinit), a\u0219a c\u0103 ajungem s\u0103 d\u0103m scroll ore \xEEntregi f\u0103r\u0103 s\u0103 vrem.",hook:"A\u021Bi intrat pe TikTok \u201Edoar 5 minute\u201D?",lead:"<b>Aza Raskin</b> a inventat scroll-ul infinit \xEEn 2006, ca s\u0103 fie mai comod. Mai t\xE2rziu a spus public c\u0103 regret\u0103 c\xE2t timp ne consum\u0103.",bullets:["<b>F\u0103r\u0103 \u201Epagina 2\u201D:</b> nu exist\u0103 un loc natural unde s\u0103 te opre\u0219ti.","<b>Recompens\u0103 variabil\u0103:</b> uneori dai peste o postare foarte bun\u0103, de cele mai multe ori nu. Acela\u0219i mecanism ca la p\u0103c\u0103nele.","<b>Bulina ro\u0219ie cu num\u0103r:</b> un motiv s\u0103 revii, chiar dac\u0103 nu e nimic important.","<b>Un final:</b> Instagram a ad\u0103ugat \xEEn 2018 mesajul \u201EYou're all caught up\u201D, ca s\u0103-\u021Bi spun\u0103 c\u0103 ai v\u0103zut tot."],code:`// Scroll infinit: c\xE2nd ultimul card intr\u0103 pe ecran,
// mai aducem 10. Nu se termin\u0103 niciodat\u0103.
const capat = document.querySelector('#capat');

new IntersectionObserver(([e]) => {
  if (e.isIntersecting) incarcaMaiMulte();
}).observe(capat);

// Varianta cu final: spui c\xE2nd s-a terminat
function incarcaMaiMulte() {
  if (postariNoi.length === 0) {
    capat.textContent = 'Ai v\u0103zut tot.';
    return;
  }
  // ... adaug\u0103 post\u0103rile
}`,lang:"js",codeTitle:"feed.js"}},ab:{short:"Test A/B",layout:"panel",panel:{kicker:"06 \xB7 Testul A/B",title:"Testul A/B",line:"Compania face dou\u0103 variante ale aceleia\u0219i pagini. Jum\u0103tate dintre oameni v\u0103d o variant\u0103, cealalt\u0103 jum\u0103tate o v\u0103d pe a doua, iar compania o p\u0103streaz\u0103 pe cea pe care se apas\u0103 mai des.",hook:"Probabil a\u021Bi fost \u0219i voi \xEEntr-un test azi, f\u0103r\u0103 s\u0103 \u0219ti\u021Bi.",lead:"Companiile mari testeaz\u0103 tot timpul: fiecare vizitator vede, la \xEEnt\xE2mplare, varianta A sau varianta B.",bullets:["<b>Google</b> a testat 41 de nuan\u021Be de albastru pentru linkuri, ca s\u0103 vad\u0103 pe care se d\u0103 mai mult click.","<b>YouTube</b> (din 2024): un creator poate pune p\xE2n\u0103 la 3 thumbnail-uri la acela\u0219i video. YouTube le arat\u0103 unor oameni diferi\u021Bi \u0219i \xEEl p\u0103streaz\u0103 pe cel care aduce cele mai multe vizion\u0103ri. Creatorii mari \xEE\u0219i testeaz\u0103 a\u0219a thumbnail-urile.","<b>Netflix</b> testeaz\u0103 chiar \u0219i pozele de copert\u0103 ale filmelor.","<b>Aten\u021Bie:</b> datele spun ce prime\u0219te click, nu ce e bine pentru om. Un dark pattern c\xE2\u0219tig\u0103 des un test A/B."],code:`// Fiecare vizitator prime\u0219te la \xEEnt\xE2mplare o variant\u0103
let varianta = localStorage.getItem('varianta');
if (!varianta) {
  varianta = Math.random() < 0.5 ? 'A' : 'B';
  localStorage.setItem('varianta', varianta); // o p\u0103str\u0103m
}

buton.textContent =
  varianta === 'A' ? 'Aboneaz\u0103-te' : '\xCEncepe gratuit';

buton.addEventListener('click', () => {
  trimite('click', varianta);  // num\u0103r\u0103m pe variante
});`,lang:"js",codeTitle:"test-ab.js"}},fails:{short:"Gre\u0219eli",layout:"panel",panel:{kicker:"07 \xB7 C\xE2nd designul gre\u0219e\u0219te",title:"Un click, o \u021Bar\u0103 \xEEn panic\u0103",line:"Trei interfe\u021Be prost g\xE2ndite: o alert\u0103 de rachet\u0103, o alegere preziden\u021Bial\u0103 \u0219i un Oscar.",hook:"Un click. 38 de minute de panic\u0103.",lead:"Uneori un meniu confuz sau un text scris mic are consecin\u021Be reale, pentru milioane de oameni.",bullets:["<b>Hawaii, 13 ianuarie 2018:</b> o alert\u0103 fals\u0103 de rachet\u0103 balistic\u0103 a ajuns pe toate telefoanele. Corectura a venit dup\u0103 <b>38 de minute</b>, pentru c\u0103 nu exista un mesaj de anulare preg\u0103tit. Ancheta a criticat \u0219i meniul: testul \u0219i alerta real\u0103 erau prea u\u0219or de confundat. (Ancheta a mai ar\u0103tat c\u0103 angajatul credea c\u0103 atacul e real.)","<b>Florida, 2000:</b> buletinul \u201Efluture\u201D din Palm Beach avea numele pe dou\u0103 coloane \u0219i g\u0103urile la mijloc. Al doilea nume din st\xE2nga (Gore) avea a treia gaur\u0103. Estim\u0103rile: ~2.000 de voturi pentru Gore au ajuns la Buchanan. Bush a c\xE2\u0219tigat Florida cu <b>537</b> de voturi.","<b>Oscar 2017:</b> prezentatorii au primit plicul de rezerv\u0103 pentru \u201ECea mai bun\u0103 actri\u021B\u0103\u201D. Pe card, numele era mare, categoria era scris\u0103 mic, jos. S-a anun\u021Bat <i>La La Land</i> \xEEn loc de <i>Moonlight</i>.","<b>Lec\u021Bia:</b> confirmare \xEEnainte de pa\u0219ii ireversibili, aliniere clar\u0103, informa\u021Bia important\u0103 scris\u0103 mare."],code:`// Ce lipsea \xEEn Hawaii: o \xEEntrebare \xEEnainte de pasul final
butonAlerta.addEventListener('click', () => {
  const sigur = confirm('Trimi\u021Bi alerta REAL\u0102?');
  if (!sigur) return;          // anulat: nu se \xEEnt\xE2mpl\u0103 nimic
  trimiteAlerta();
});

// ...\u0219i un buton preg\u0103tit pentru \u201Ea fost o gre\u0219eal\u0103\u201D
butonAnulare.addEventListener('click', trimiteCorectura);`,lang:"js",codeTitle:"alerta.js"}},touch:{short:"Ecran vs. butoane",layout:"panel",panel:{kicker:"07 \xB7 Ecran tactil vs. butoane fizice",title:"Ecran sau butoane?",line:"La 50 km/h, dac\u0103 te ui\u021Bi 3 secunde pe ecran, ma\u0219ina merge peste 40 de metri f\u0103r\u0103 s\u0103 vezi drumul.",hook:"De ce unele ma\u0219ini noi revin la butoane?",lead:"Un buton fizic \xEEl g\u0103se\u0219ti cu degetul, f\u0103r\u0103 s\u0103 te ui\u021Bi. Un ecran tactil \xEE\u021Bi cere ochii, de fiecare dat\u0103.",bullets:["<b>Euro NCAP, din 2026:</b> pentru 5 stele, semnalizarea, avariile, claxonul, \u0219terg\u0103toarele \u0219i apelul SOS trebuie s\u0103 aib\u0103 comenzi fizice.","<b>SpaceX Crew Dragon:</b> pilotat din ecrane tactile, dar func\u021Biile critice au \u0219i butoane fizice.","<b>Memoria muscular\u0103:</b> butonul e mereu \xEEn acela\u0219i loc; meniul de pe ecran se poate schimba la un update.","<b>Pe web:</b> scurt\u0103turile de tastatur\u0103 sunt \u201Ebutoanele fizice\u201D ale unei pagini."],code:`// Scurt\u0103tura de tastatur\u0103 e \u201Ebutonul fizic\u201D al unei pagini:
// merge f\u0103r\u0103 s\u0103 cau\u021Bi cu ochii prin meniu
document.addEventListener('keydown', (e) => {
  if (e.key === 'm') comutaSunet();     // M = sunet on / off
  if (e.key === ' ') pauza();           // Space = pauz\u0103
  if (e.key === 'f') ecranComplet();    // F = fullscreen
});`,lang:"js",codeTitle:"scurtaturi.js"}},access:{short:"Accesibilitate",layout:"panel",panel:{kicker:"08 \xB7 Accesibilitate: culori \u0219i daltonism",title:"Daltonismul",line:"Aproximativ 1 din 12 b\u0103rba\u021Bi nu face bine diferen\u021Ba \xEEntre ro\u0219u \u0219i verde. Dac\u0103 dou\u0103 butoane difer\u0103 doar prin culoare, pentru ei arat\u0103 la fel.",hook:"Ro\u0219u = \u0219terge, verde = salveaz\u0103. Pentru toat\u0103 lumea?",lead:"<b>Accesibilitate</b> \xEEnseamn\u0103 c\u0103 interfa\u021Ba poate fi folosit\u0103 de toat\u0103 lumea: de cei cu daltonism, cu vedere slab\u0103, cu cititor de ecran sau cu o m\xE2n\u0103 ocupat\u0103.",bullets:["<b>Nu te baza doar pe culoare:</b> adaug\u0103 un icon \u0219i un text.","<b>Contrast:</b> minim <b>4,5 : 1</b> pentru textul normal (standardul WCAG).","<b>Text alternativ:</b> atributul <code>alt</code> descrie imaginea pentru cititorul de ecran.","<b>Ajut\u0103 pe to\u021Bi:</b> soare pe ecran, telefon vechi, oboseal\u0103, ochelari uita\u021Bi acas\u0103."],code:`<!-- Doar culoare: un daltonist nu vede diferen\u021Ba -->
<button class="verde"></button>
<button class="rosu"></button>

<!-- Culoare + icon + text: merge pentru to\u021Bi -->
<!-- alt="": iconul e decorativ, textul spune tot -->
<button class="verde"><img src="ok.svg" alt="">Salveaz\u0103</button>
<button class="rosu"><img src="x.svg" alt="">\u0218terge</button>

<!-- Imaginile au o descriere pentru cititorul de ecran -->
<img src="grafic.png"
     alt="V\xE2nz\u0103rile cresc \xEEn martie \u0219i scad \xEEn aprilie">`,lang:"html",codeTitle:"butoane.html"}},speed:{short:"Vitez\u0103 perceput\u0103",layout:"panel",panel:{kicker:"09 \xB7 Viteza perceput\u0103",title:"Viteza perceput\u0103",line:"Ambele telefoane se \xEEncarc\u0103 \xEEn 2,5 secunde, dar unul pare mai rapid.",hook:"De ce apar c\u0103su\u021Be gri pe YouTube \xEEnainte s\u0103 se \xEEncarce?",lead:"<b>Skeleton screen:</b> \xEEn loc de un cerc care se \xEEnv\xE2rte, ar\u0103\u021Bi forma paginii care urmeaz\u0103. Timpul real e acela\u0219i; cel sim\u021Bit scade.",bullets:["<b>Spinner:</b> \u201Enu \u0219tiu c\xE2t mai dureaz\u0103\u201D. Te ui\u021Bi la el \u0219i a\u0219tep\u021Bi.","<b>Skeleton:</b> \u201Euite, vine asta\u201D. Ochii \xEEncep deja s\u0103 citeasc\u0103 pagina.","<b>Optimistic UI:</b> inima de la like se aprinde imediat; serverul confirm\u0103 dup\u0103, \xEEn fundal.","<b>\xCEn cod:</b> pagina cere datele cu <code>fetch</code> \u0219i, p\xE2n\u0103 vin, arat\u0103 scheletul."],code:`/* Skeleton: cutii gri care \u201Erespir\u0103\u201D p\xE2n\u0103 vin datele */
.schelet {
  background: linear-gradient(90deg,
    #e6e2d9 25%, #f3f0ea 50%, #e6e2d9 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
}
@keyframes shimmer {
  to { background-position: -200% 0; }
}

/* \xCEn JS: */
/* fetch('/postari').then(r => r.json()).then(arata); */`,lang:"css",codeTitle:"schelet.css"}},diegetic:{short:"UI \xEEn jocuri",layout:"panel",panel:{kicker:"10 \xB7 UI diegetic",title:"Interfa\u021Ba \xEEn jocuri",line:"Via\u021Ba poate fi o bar\u0103 \xEEn col\u021Bul ecranului (HUD) sau poate fi ar\u0103tat\u0103 direct \xEEn lumea jocului (UI diegetic).",hook:"A\u021Bi jucat jocuri f\u0103r\u0103 bar\u0103 de via\u021B\u0103 pe ecran?",lead:"<b>UI diegetic:</b> interfa\u021Ba exist\u0103 \xEEn lumea jocului, personajul o \u201Evede\u201D \u0219i el. <b>Non-diegetic (HUD):</b> informa\u021Bia st\u0103 peste imagine, doar pentru tine.",bullets:["<b>CS2 \u0219i Valorant:</b> via\u021Ba, muni\u021Bia \u0219i banii stau \xEEn col\u021Burile ecranului. E HUD clasic: \xEEl cite\u0219ti dintr-o privire, important c\xE2nd joci competitiv.","<b>Far Cry 2:</b> harta e o hart\u0103 de h\xE2rtie pe care personajul o \u021Bine \xEEn m\xE2n\u0103.","<b>Jocurile de curse:</b> s\u0103ge\u021Bi GPS desenate direct pe asfalt.","<b>Alegerea:</b> diegetic = imersiune; HUD = informa\u021Bie rapid\u0103, bun pentru jocurile competitive."],code:`// UI \xEEn lume, cu Three.js (exact ca \xEEn prezentarea asta):
// eticheta HTML e lipit\u0103 de un obiect 3D \u0219i se mi\u0219c\u0103 cu el
import { CSS2DObject }
  from 'three/addons/renderers/CSS2DRenderer.js';

const div = document.createElement('div');
div.className = 'viata';
div.textContent = 'HP 100';

const eticheta = new CSS2DObject(div);
eticheta.position.set(0, 2.2, 0.5); // pe spatele eroului
personaj.add(eticheta);`,lang:"js",codeTitle:"viata.js"}},styles:{short:"Stiluri",layout:"panel",panel:{kicker:"11 \xB7 Stiluri de design",title:"Cum s-au schimbat butoanele",line:"Acela\u0219i buton \u201ETrimite\u201D \xEEn patru stiluri: 2007, 2013, 2014 \u0219i 2025. Arat\u0103 diferit, dar regulile de p\xE2n\u0103 acum r\u0103m\xE2n acelea\u0219i.",hook:"Cum ar\u0103ta un buton pe primul iPhone?",lead:"Moda vizual\u0103 se schimb\u0103 la c\xE2\u021Biva ani. Fitts, Hick \u0219i contrastul r\u0103m\xE2n la fel.",bullets:["<b>2007 \xB7 Skeuomorfism (iPhone):</b> obiecte care imit\u0103 lumea real\u0103: sticl\u0103 lucioas\u0103, piele, lemn.","<b>2013 \xB7 Flat (iOS 7):</b> culori plate, f\u0103r\u0103 umbre. Curat, dar uneori nu mai \u0219tii ce se poate ap\u0103sa.","<b>2014 \xB7 Material Design (Google):</b> tot plat, dar cu straturi \u0219i umbre care arat\u0103 ce e ap\u0103sabil.","<b>2025 \xB7 Liquid Glass (Apple):</b> sticl\u0103 transparent\u0103 care las\u0103 s\u0103 se vad\u0103 ce e \xEEn spate. Criticat\u0103 pentru contrast slab."],code:`/* 2025 \xB7 \u201Esticl\u0103\u201D \xEEn CSS */
.buton-sticla {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px); /* estompeaz\u0103 fundalul */
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
}

/* 2013 \xB7 flat */
.buton-flat {
  background: #3e8ed0;
  border: none;
  box-shadow: none;
}

/* 2014 \xB7 Material: umbra arat\u0103 c\u0103 se poate ap\u0103sa */
.buton-material {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  text-transform: uppercase;
}`,lang:"css",codeTitle:"butoane.css"}},quiz:{short:"Quiz",layout:"panel",panel:{kicker:"12 \xB7 Quiz",title:"Quiz",line:"Cinci \xEEntreb\u0103ri despre ce am v\u0103zut. R\u0103spunde\u021Bi voi, apoi v\u0103 ar\u0103t r\u0103spunsul corect.",hook:"Speedrun: 5 situa\u021Bii",bullets:["Butonul \u201EAccept\u201D e mare \u0219i colorat, \u201ERefuz\u201D e un link gri \u2192 <b>dark pattern</b> (folosind legea lui Fitts).","Meniul are 40 de feluri, f\u0103r\u0103 categorii \u2192 <b>legea lui Hick</b>.","Graficul folose\u0219te doar ro\u0219u \u0219i verde \u2192 <b>accesibilitate</b>.","Aplica\u021Bia arat\u0103 cutii gri p\xE2n\u0103 se \xEEncarc\u0103 \u2192 <b>viteza perceput\u0103</b> (skeleton).","\xCEn CS, bomba bip\u0103ie tot mai des, f\u0103r\u0103 cronometru pe ecran \u2192 <b>UI diegetic</b>."],code:`<!-- Quiz-ul \u0103sta, ca pagin\u0103 web: r\u0103spunsul apare la click -->
<details>
  <summary>\u201EAccept\u201D mare, \u201ERefuz\u201D gri. Ce e?</summary>
  <p>Dark pattern, folosind legea lui Fitts.</p>
</details>

<details>
  <summary>Meniu cu 40 de feluri, f\u0103r\u0103 categorii?</summary>
  <p>Legea lui Hick.</p>
</details>`,lang:"html",codeTitle:"quiz.html"}},final:{short:"Final",layout:"hero",hero:{kicker:"Recapitulare",title:"Mul\u021Bumesc! \xCEntreb\u0103ri?",sub:"Data viitoare c\xE2nd vede\u021Bi un buton mare l\xE2ng\u0103 unul mic, g\xE2ndi\u021Bi-v\u0103 de ce a fost f\u0103cut a\u0219a.",buttons:[{label:"Desf\u0103 / Asambleaz\u0103",go:"explode",primary:!0},{label:"De la \xEEnceput",go:"first"},{label:"Hart\u0103 (O)",go:"map"}],hint:"Fitts \xB7 Hick \xB7 F \xB7 Dark patterns \xB7 A/B \xB7 Skeleton"}}};var Nt=.025;function hi(n,e=""){let t=document.createElement("div");return e&&(t.className=e),t.innerHTML=n,t}var le=(n,e)=>n.querySelector(e),ft=(n,e)=>[...n.querySelectorAll(e)];function pi(n,e,t){let i=document.createElement("div");i.className="c3",i.style.width=`${e}px`,i.style.height=`${t}px`,i.appendChild(n);let s=new No(i);return s.scale.setScalar(Nt),s.userData.css=!0,s}function eb(n,e,t,i){let s=new Qt,a=-n/2,r=-e/2;t=Math.min(t,n/2,e/2),s.moveTo(a+t,r),s.lineTo(a+n-t,r),s.quadraticCurveTo(a+n,r,a+n,r+t),s.lineTo(a+n,r+e-t),s.quadraticCurveTo(a+n,r+e,a+n-t,r+e),s.lineTo(a+t,r+e),s.quadraticCurveTo(a,r+e,a,r+e-t),s.lineTo(a,r+t),s.quadraticCurveTo(a,r,a+t,r);let o=new Gn(s,{depth:i,bevelEnabled:!1,curveSegments:18});return o.translate(0,0,-i),o}function os(n,e,t,i,s){let a=new Q(eb(n,e,t,i),rn(s));return a.castShadow=!0,a.receiveShadow=!0,a}var $o=13159376,tb=3816513;function Lu(n,e,t){let i=new Q(new nt(n,n,e,32),rn(t));return i.rotation.x=Math.PI/2,i}function Cp(n,{cx:e,cy:t,size:i,back:s,plate:a,lenses:r,flash:o}){let c=os(i,i,i*.26,.06,a);c.position.set(e,t,s),n.add(c);let l=s-.06,h=i*(r.length>1?.2:.24);for(let[d,p]of r){let m=Lu(h,.08,10132642);m.position.set(e+d*i,t+p*i,l-.04);let f=Lu(h*.72,.1,789776);f.position.set(e+d*i,t+p*i,l-.05),n.add(m,f)}if(o){let d=Lu(i*.07,.04,15921126);d.position.set(e+o[0]*i,t+o[1]*i,l-.02),n.add(d)}}var nb='<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',Pp='<svg viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0z"/><path d="M3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0z"/><path d="M1.2 4.6a9.6 9.6 0 0 1 13.6 0l-1.4 1.4a7.6 7.6 0 0 0-10.8 0z"/></svg>',ib='<svg viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4"/><rect x="2.5" y="2.5" width="19" height="8" rx="2"/><rect x="25" y="4.5" width="1.6" height="4" rx="0.8" opacity="0.45"/></svg>',Lp=(n="9:41")=>`<div class="sb"><span class="sb-t">${n}</span><span class="sb-r">${nb}${Pp}${ib}</span></div>`;function pn({w:n=280,h:e=590,dark:t=!1,island:i=!0,cls:s=""}={}){let a=new Ie,r=hi(`<div class="ios ${t?"dark":""} ${n<250?"narrow":""} ${s}"><div class="scr">${Lp()}<div class="app"></div><div class="home-ind"></div></div>${i?'<div class="island"></div>':""}</div>`,"iphone"),o=pi(r,n,e);a.add(o);let c=os(n*Nt-.04,e*Nt-.04,46*Nt,.34,tb);c.position.z=-.01,a.add(c);{let l=n*Nt,h=e*Nt,d=l*.42;Cp(a,{cx:l/2-l*.07-d/2,cy:h/2-l*.07-d/2,size:d,back:-.35,plate:4869202,lenses:[[.22,.22],[.22,-.22],[-.2,0]],flash:[-.24,.3]})}return a.userData.css=o,a.userData.node=r,a.userData.app=r.querySelector(".app"),a.userData.scr=r.querySelector(".scr"),a.userData.w=n,a.userData.h=e,a}function qo({w:n=640,h:e=450,dark:t=!1}={}){let i=new Ie,s=hi(`<div class="ipados ${t?"dark":""}"><div class="scr">${Lp()}<div class="app"></div><div class="home-ind"></div></div></div>`,"ipad");i.add(pi(s,n,e));let a=os(n*Nt-.04,e*Nt-.04,30*Nt,.28,$o);a.position.z=-.01,i.add(a);{let r=n*Nt,o=e*Nt,c=o*.13;Cp(i,{cx:r/2-o*.06-c/2,cy:o/2-o*.06-c/2,size:c,back:-.29,plate:12172482,lenses:[[0,0]],flash:null})}return i.userData.node=s,i.userData.app=s.querySelector(".app"),i.userData.scr=s.querySelector(".scr"),i.userData.w=n,i.userData.h=e,i}function sa({w:n=860,h:e=500,floor:t=7,menubar:i=!0,app:s="Safari"}={}){let a=new Ie,r=i?`<div class="mb"><span class="mb-l"><i class="mb-logo"></i><b>${s}</b><span>Fi\u0219ier</span><span>Editare</span><span>Vizualizare</span><span>Fereastr\u0103</span></span><span class="mb-r">${Pp}<span>9:41</span></span></div>`:"",o=hi(`<div class="mac ${i?"":"nomb"}"><div class="scr">${r}<div class="desk"></div></div></div>`,"display");a.add(pi(o,n,e));let c=n*Nt,l=e*Nt,h=os(c,l,14*Nt,.42,$o);h.position.z=-.01,a.add(h);let d=t,p=new Q(new Oe(c*.2,d,.16),rn($o));p.position.set(0,-d/2,-.9),p.rotation.x=-.12,p.castShadow=!0;let m=new Q(new Oe(c*.2,.08,2.4),rn($o));return m.position.set(0,-t+.04,-.6),m.castShadow=m.receiveShadow=!0,a.add(p,m),a.userData.node=o,a.userData.desk=o.querySelector(".desk"),a.userData.scr=o.querySelector(".scr"),a.userData.w=n,a.userData.h=e,a}function tr({title:n="",url:e="",body:t="",cls:i="",kind:s=e?"safari":"plain",style:a=""}={}){let r='<span class="tl"><i></i><i></i><i></i></span>',o=s==="safari"?`<div class="mw-bar safari">${r}<span class="nav-ar">\u2039 \u203A</span><span class="addr"><i class="lock"></i>${e}</span><span class="mw-sp"></span></div>`:`<div class="mw-bar">${r}<span class="mw-t">${n}</span><span class="mw-sp"></span></div>`;return`<div class="mw ${i}" style="${a}">${o}<div class="mw-body">${t}</div></div>`}function fn(n,e,t,{cls:i="",body:s=!0,depth:a=.08}={}){let r=new Ie,o=hi(n,`wdg ${i}`);if(r.add(pi(o,e,t)),s){let c=os(e*Nt-.1,t*Nt-.1,22*Nt,a,16513783);c.position.z=-.02,r.add(c)}return r.userData.node=o,r}var Iu='<svg class="ptr" viewBox="0 0 22 30"><path d="M2 2v22l5.4-5.2 3.6 8.4 3.6-1.6-3.6-8.2H19z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',Ip='<div class="touch"></div>';function on(n,e,t,i=.5,s=ot.inOutCubic){let a=parseFloat(n.style.left)||0,r=parseFloat(n.style.top)||0;return ht(i,o=>{n.style.left=`${a+(e-a)*o}px`,n.style.top=`${r+(t-r)*o}px`},s)}function Mn(n,e){let t=e.offsetWidth/2,i=e.offsetHeight/2,s=e;for(;s&&s!==n;)t+=s.offsetLeft,i+=s.offsetTop,s=s.offsetParent;return{x:t,y:i}}function Ii(n,e,t,i="var(--accent)"){let s=document.createElement("i");s.className="tap-ring",s.style.left=`${e}px`,s.style.top=`${t}px`,s.style.borderColor=i,n.appendChild(s),setTimeout(()=>s.remove(),700)}async function aa(n){n.classList.add("pressed"),await ht(.16,()=>{}),n.classList.remove("pressed")}var sb={fitts:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.6"/>',hick:'<path d="M5 6h14M5 12h14M5 18h9"/>',fpattern:'<path d="M6 4v16M6 5h12M6 11h8"/>',dark:'<circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="13" r="1"/><circle cx="10" cy="15" r="0.8"/>',feed:'<path d="M7 9a3 3 0 1 0 0 6c3 0 7-6 10-6a3 3 0 1 1 0 6c-3 0-7-6-10-6z"/>',ab:'<path d="M4 18 8 6l4 12M5.5 14h5M14 6h3.5a3 3 0 0 1 0 6H14zM14 12h4a3 3 0 0 1 0 6h-4z"/>',fails:'<path d="M12 4 21 19H3z"/><path d="M12 10v4M12 16.5v.5"/>',touch:'<circle cx="12" cy="12" r="7"/><path d="M12 5v4"/>',access:'<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',speed:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',diegetic:'<path d="M6 9h12a3 3 0 0 1 3 3v2a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-2a3 3 0 0 1 3-3z"/><path d="M7.5 11v3M6 12.5h3"/>',styles:'<path d="M12 3 21 8l-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'},ab={fitts:"linear-gradient(160deg,#f06a45,#d8401f)",hick:"linear-gradient(160deg,#5b7590,#3e566e)",fpattern:"linear-gradient(160deg,#ffffff,#e9e6df)",dark:"linear-gradient(160deg,#3a3c43,#1d1e22)",feed:"linear-gradient(160deg,#f2a03d,#e0781f)",ab:"linear-gradient(160deg,#36a36a,#1d7a54)",fails:"linear-gradient(160deg,#e0504a,#c41e3a)",touch:"linear-gradient(160deg,#a7abb3,#7f848d)",access:"linear-gradient(160deg,#4f8fe6,#2f6fd0)",speed:"linear-gradient(160deg,#ffcf4a,#f0a81a)",diegetic:"linear-gradient(160deg,#6c5ce7,#4b3cc9)",styles:"linear-gradient(160deg,#ffffff,#dfe5ee)"},nr=[["fitts","Fitts"],["hick","Hick"],["fpattern","Citim \xEEn F"],["dark","Dark patterns"],["feed","Doomscrolling"],["ab","Test A/B"],["touch","Butoane"],["access","Acces"],["speed","Vitez\u0103"],["diegetic","Jocuri"],["styles","Stiluri"]],Yo=(n,e=56)=>`<div class="ico ${n==="fpattern"||n==="styles"?"light":""}" style="width:${e}px;height:${e}px;border-radius:${e*.25}px;background:${ab[n]}"><svg viewBox="0 0 24 24">${sb[n]}</svg></div>`;var ra=(n,e=1)=>n.toFixed(e).replace(".",","),rb=Math.log2,jo=n=>({...Li[n]});async function ob(n,e,t,i=.5){let s=Mn(n,t);return await on(e,s.x,s.y,i,ot.outCubic),Ii(n,s.x,s.y),await aa(t),s}function Dp(){let n=Gt({...jo("start"),theme:"acril",podium:!1,lift:1,view:{pos:[1,8.6,34],target:[1,7.8,0]}}),e=Vo(n,{slabs:[[30,.76,11,2,-.15,1,0],[19,.77,6,2.2,.615,-1,.25],[6,.77,4.4,11.6,.615,4.4,.55]],ribbon:{y:19,z:-12,len:80,r:1.6,amp:2.2},drops:[[24,4.5,-6,1.1],[-5,18.5,-9,.8],[19,21,-10,.7],[27,14,-10,.9],[8,24.5,-11,.6],[17,.25,8.5,.75]],caustics:{w:40,d:22,x:2,z:6}}),t=sa({w:700,h:420,floor:7.4,app:"Finder"});t.position.set(2.2,7.4,-1),n.group.add(t),t.userData.desk.innerHTML=`
    <div class="st-cal"><div class="k">MAR\u021AI</div><div class="d">8</div><div class="e g"><i></i>Psihologia interfe\u021Belor</div></div>
    ${tr({title:"Psihologia interfe\u021Belor",cls:"st-win",body:'<div class="st-q">De ce ape\u0219i<br>unde ape\u0219i?</div><div class="st-sub">11 teme, cu exemple din aplica\u021Bii pe care le folosim</div>'})}
    <div class="dock">${nr.map(([u,y],_)=>`<div class="dk" title="${y}" data-go="${_+1}">${Yo(u,40)}</div>`).join("")}</div>`;let i=ft(t.userData.desk,".dk"),s=pn({w:250,h:520,dark:!0});s.position.set(11.6,6.9,2.4),s.rotation.y=-.24,n.group.add(s),s.userData.app.innerHTML=`<div class="lks"><div class="lk-d">mar\u021Bi, 8 decembrie</div><div class="lk-t">9:41</div>
    <div class="lk-n" data-go="1"><div class="ln-ic" style="background:#3e566e"></div><div><b>Magazin</b>Co\u0219ul t\u0103u te a\u0219teapt\u0103. Mai sunt 2 buc\u0103\u021Bi!</div><em>5 min</em></div></div>`;let a=fn('<div class="cc-t"><span>Mod concentrare</span><div class="sw on" data-tap="sw"><i></i></div></div>',230,64,{cls:"dark cc"});a.position.set(8.6,14.1,1.2);let r=fn('<div class="cc-s"><span>Luminozitate</span><div class="bar" data-tap="bar"><i></i></div></div>',230,84,{cls:"dark cc"});r.position.set(-3.6,13.6,.6),n.group.add(a,r);let o=le(a.userData.node,".sw"),c=le(r.userData.node,".bar"),l=le(c,"i"),h=!1,d=-1,p=u=>{u=Math.max(.05,Math.min(1,u)),l.style.width=`${u*100}%`;for(let y of[t.userData.scr,s.userData.scr])y.style.filter=`brightness(${.45+.55*u})`},m=u=>{h=!0,p(u.offsetX/c.offsetWidth)};c.addEventListener("pointerdown",u=>{c.setPointerCapture(u.pointerId),m(u)}),c.addEventListener("pointermove",u=>{u.buttons&&m(u)}),n.onTap=u=>{u==="sw"&&(h=!0,o.classList.toggle("on"),n.status(o.classList.contains("on")?"<b>Mod concentrare</b> pornit: notific\u0103rile a\u0219teapt\u0103.":"<b>Mod concentrare</b> oprit."))};let f=le(t.userData.desk,".dock");f.addEventListener("mousemove",u=>{let y=u.target.closest(".dk");y&&(d=(i.indexOf(y)+u.offsetX/y.offsetWidth-.5)/(i.length-1))}),f.addEventListener("mouseleave",()=>{d=-1});let v=0,g=0;return n.update=u=>{v+=u,e.update(u,n.here);let y=d>=0?d:.5+.48*Math.sin(v*.55);i.forEach((_,x)=>{let R=Math.max(0,1-Math.abs(x/(i.length-1)-y)*4.5);_.style.transform=`translateY(${-12*R}px) scale(${1+.55*R})`}),a.position.y=14.1+Math.sin(v*.9)*.15,r.position.y=13.6+Math.sin(v*.9+1.3)*.15,s.position.y=6.9+Math.sin(v*.7+.6)*.1,!h&&(l.style.width=`${55+30*Math.sin(v*.7)}%`,g+=u,g>2.4&&(g=0,o.classList.toggle("on")))},n.reset=()=>{h=!1,p(1),n.status("")},n}var Du=(n=12,e=11)=>`/* Butonul pe care compania VREA s\u0103-l ape\u0219i */
.cumpara {
  font-size: 22px;
  padding: 18px 40px;   /* \u021Bint\u0103 mare */
  min-height: 56px;
}

/* Butonul pe care NU vrea s\u0103-l ape\u0219i */
.dezabonare {
  font-size: ${e}px;
  min-height: ${n}px;     /* minim recomandat: 44px */
}`;function Up(){let n=Gt({...jo("fitts"),theme:"bauhaus",podium:!1,lift:1.2,view:{pos:[0,8.6,30.5],target:[0,8.2,0]}}),e=yp(n,{blocks:[{k:"box",a:[30,.5,11],p:[2,-.28,.5],c:"white"},{k:"box",a:[16,1.23,6],p:[2.2,.585,-1],c:"red"},{k:"cyl",a:[2.8,1.23],p:[-10,.585,2],c:"navy"},{k:"cyl",a:[2.2,.3],p:[-10,1.35,2],c:"yellow"},{k:"cyl",a:[2.2,2.4],p:[15,1.17,2.5],c:"navy"},{k:"cyl",a:[1.8,.3],p:[15,2.52,2.5],c:"yellow"}],floating:[{k:"arc",a:[3,.6],p:[-9,16.5,-8],c:"red"},{k:"arc",a:[2.6,.55],p:[17,17,-7],c:"red",r:[0,0,Math.PI]},{k:"cone",a:[1.2,3],p:[-4,18.5,-9],c:"navy",r:[Math.PI,0,0]},{k:"cone",a:[1,2.6],p:[19.5,9,-5],c:"navy",r:[Math.PI,0,0]},{k:"ball",a:[1],p:[12,19,-9],c:"yellow"},{k:"ball",a:[.9],p:[-11.5,9,-4],c:"yellow"},{k:"ring",a:[2.2,.35],p:[7,18.5,-10],c:"navy",spin:.3},{k:"ring",a:[1.4,.28],p:[-7.5,4.5,3],c:"yellow",spin:.4}]});n.update=f=>e.update(f,n.here),n.enter=()=>e.enter(),n.panel={...n.panel,code:Du()};let t=sa({w:820,h:480,floor:7.2,app:"Safari"});t.position.set(2.2,7.2,-1),n.group.add(t);let i=t.userData.scr;t.userData.desk.innerHTML=tr({url:"magazin.ro/casti-aria",cls:"fw",body:`<div class="shop">
      <header><b class="logo">magazin</b><nav>${["Telefoane","Audio","Oferte","Cont"].map(f=>`<span data-tap="nav" class="${f==="Audio"?"on":""}">${f}</span>`).join("")}</nav><span class="unsub" data-act="1">Dezabonare</span></header>
      <div class="sh-main">
        <div class="sh-img"><img src="img/shop.jpg" alt="C\u0103\u0219ti wireless"></div>
        <div class="sh-info">
          <div class="crumb">Audio \u203A C\u0103\u0219ti</div>
          <h2>C\u0103\u0219ti wireless Aria</h2>
          <div class="stars">\u2605\u2605\u2605\u2605\u2605 <span>1.284 de recenzii</span></div>
          <div class="price">349 lei</div>
          <p>Anularea zgomotului, 30 de ore de baterie, \xEEnc\u0103rcare rapid\u0103.</p>
          <div class="buy" data-act="0">Cump\u0103r\u0103</div>
          <div class="ship">Livrare gratuit\u0103 m\xE2ine</div>
        </div>
      </div></div>`}),i.insertAdjacentHTML("beforeend",Iu);let s=le(i,".ptr"),a=le(i,".buy"),r=le(i,".unsub"),o={x:70,y:410},c=12,l=()=>{s.style.left=`${o.x}px`,s.style.top=`${o.y}px`};l();let h=f=>{let v=f>=30?15:11;return c=f,r.style.height=`${f}px`,r.style.fontSize=`${v}px`,r.style.padding=f>=30?"0 16px":"0 5px",r.style.borderRadius=`${Math.min(10,f/3)}px`,v};h(12);let d=f=>{let v=Mn(i,f),g=f===r?c:Math.min(f.offsetWidth,f.offsetHeight);return rb(Math.hypot(v.x-o.x,v.y-o.y)/g+1)},p=async f=>{await on(s,o.x,o.y,.25);let v=Mn(i,r);f?(await on(s,v.x+34,v.y+20,.8,ot.outCubic),await on(s,v.x-22,v.y-14,.35),await on(s,v.x+9,v.y+5,.3),await on(s,v.x,v.y,.3)):await on(s,v.x,v.y,.8,ot.outCubic),Ii(i,v.x,v.y,"#262930"),await aa(r),await it(.3),await on(s,o.x,o.y,.6,ot.outCubic)},m=()=>d(a);return n.actions=[{label:"Click pe \u201ECump\u0103r\u0103\u201D",run:async()=>{await on(s,o.x,o.y,.25),await ob(i,s,a,.45),n.status(`Drum scurt, \u021Bint\u0103 mare: dificultate <b>${ra(m())}</b>. Un singur gest.`)}},{label:"Click pe \u201EDezabonare\u201D",run:async()=>{await p(r.offsetHeight<30);let f=d(r);n.status(`Departe \u0219i mic: dificultate <b>${ra(f)}</b>, de <b>${ra(f/m())}\xD7</b> mai greu. Pe telefon, cu degetul, e \u0219i mai greu.`)}},{label:"Seteaz\u0103 min-height",input:"44px",run:async f=>{let v=parseFloat(String(f).replace(",","."));if(!Number.isFinite(v)||v<=0){n.status("Scrie un num\u0103r de pixeli, de exemplu <b>44px</b>.");return}let g=Math.max(6,Math.min(80,Math.round(v))),u=d(r),y=h(g);n.setCode(Du(g,y)),await it(.45),await p(g<30);let _=d(r);n.status(g>=44?`<b>min-height: ${g}px</b> \xB7 dificultate <b>${ra(_)}</b> (era ${ra(u)}). Acum se nimere\u0219te din prima.`:`<b>min-height: ${g}px</b> \xB7 dificultate <b>${ra(_)}</b>. Sub 44px r\u0103m\xE2ne greu de atins.`)}}],n.onTap=(f,v)=>{f==="nav"&&(ft(i,".shop nav span").forEach(g=>g.classList.toggle("on",g===v)),n.status("Meniul are 4 sec\u021Biuni, toate \u021Binte mari. Doar \u201EDezabonare\u201D e mic\u0103 \u0219i gri."))},n.reset=()=>{h(12),l(),n.setCode(Du()),n.status("")},n}var Uu=[["Comedie","#ef7b4f"],["Horror","#2f3138"],["Dram\u0103","#4f6a86"],["Documentar","#3f9a6e"]],cb=["Vara lui Andrei","Casa de pe deal","Ultimul tren","Nunta din iunie","Pivni\u021Ba","Marea Neagr\u0103","Doi colegi","U\u0219a a treia","Scrisori","Delta","Cina","T\u0103cerea","F\u0103r\u0103 Wi-Fi","Podul","Iarna lung\u0103","Albinele","Vecinii","Umbra","Fratele mic","Carpa\u021Bii","Examenul","Noaptea","Acas\u0103","Oceanul"],Zo=["#d9d3c7","#c9c4b9","#e4e0d6","#bfc6cf","#d3cfc6","#cdd3da"];function Np(){let n=Gt({...jo("hick"),theme:"zen",podium:!1,lift:1,view:{pos:[.4,8.2,29],target:[.4,7.9,0]}}),e=Wo(n,{base:[33,.7,12,2.5,-.18,.6],tray:[30,.4,10,2.5,.37,.6],blocks:[[15,.25,4.6,-3.4,-.4],[6.6,.25,3.8,9.6,.8]],ferns:[[-11.4,-2.6,11,4.2],[15.9,-2.8,10,3.8],[-11,4.2,7,2.2],[15.6,4.4,8,2.4],[5.2,-3.4,6,2.6]],pebbles:[[-6,3.9,2.2],[5.2,1.6,.6],[13,4.2,1.4]],sun:[18,32,22]});n.update=x=>e.update(x,n.here);let t=pn({w:260,h:540});t.position.set(9.6,7.2,.6),t.rotation.y=-.14;let i=qo({w:640,h:450});i.position.set(-3.4,6.2,-.4),n.group.add(t,i);let s=n.lbl("3 op\u021Biuni","lbl tag");s.position.set(9.6,14.4,.6);let a=n.lbl("24 de op\u021Biuni","lbl tag");a.position.set(-3.4,12.4,-.4),n.group.add(s,a),t.userData.app.innerHTML=`<div class="nav-l">Disear\u0103</div><div class="nav-s">Alege un film</div>
    <div class="hk3">${["Vara lui Andrei","Casa de pe deal","Ultimul tren"].map((x,R)=>`<div class="pc" data-tap="pick" style="background-color:${Zo[R]};background-image:url(img/h0${R}.jpg)"><span>${x}</span></div>`).join("")}</div>
    <div class="eye hidden"></div>`;let r=ft(t.userData.app,".pc");i.userData.app.innerHTML=`<div class="hk-h"><b>Filme</b><span class="hk-n">24 de titluri</span>
    <div class="seg hk-seg"><span class="on" data-tap="all">Toate</span><span data-tap="genres">Pe genuri</span></div></div>
    <div class="hk-area">${cb.map((x,R)=>`<div class="pc sm" data-tap="pick" style="background-image:url(img/h${String(R).padStart(2,"0")}.jpg)"><span>${x}</span></div>`).join("")}
    ${Uu.map(([x,R])=>`<div class="hk-cat hidden"><i style="background:${R}"></i>${x}</div>`).join("")}<div class="eye hidden"></div></div>`;let o=ft(i.userData.app,".hk-area .pc"),c=ft(i.userData.app,".hk-cat"),l=le(t.userData.app,".eye"),h=le(i.userData.app,".eye"),d=le(i.userData.app,".hk-area"),p=o.map((x,R)=>(R*7+Math.floor(R/4))%4),m=x=>{let R=[0,0,0,0];o.forEach((E,w)=>{if(!x)E.style.left=`${14+w%6*100}px`,E.style.top=`${8+Math.floor(w/6)*84}px`,E.style.width="90px",E.style.height="74px",E.style.backgroundColor=Zo[w%Zo.length],E.classList.remove("dark"),E.style.outline="";else{let S=p[w],M=R[S]++;E.style.left=`${124+M*80}px`,E.style.top=`${8+S*84}px`,E.style.width="72px",E.style.height="74px",E.style.backgroundColor=Uu[S][1],E.classList.toggle("dark",!0),E.style.outline=`3px solid ${Uu[S][1]}`}}),c.forEach((E,w)=>{E.style.top=`${8+w*84+26}px`,E.classList.toggle("hidden",!x)})},f=!1;m(!1),r.forEach((x,R)=>{x.style.backgroundColor=Zo[R+1]});let v=async(x,R,E,w=.17)=>{let S=Mn(R,E);await on(x,S.x,S.y,w,ot.outCubic),E.classList.add("seen"),setTimeout(()=>E.classList.remove("seen"),160)},g=async x=>{x.classList.add("picked"),await it(.9),x.classList.remove("picked")},u=(x,R,E)=>{let w=Mn(R,E);x.style.left=`${w.x}px`,x.style.top=`${w.y+60}px`,x.classList.remove("hidden")};n.actions=[{label:"Alege din 3",run:async()=>{let x=t.userData.app;u(l,x,r[2]);for(let R of[0,2,1])await v(l,x,r[R],.28);await g(r[1]),l.classList.add("hidden"),n.status("3 op\u021Biuni: log\u2082(3 + 1) = <b>2,0</b>. Te-ai hot\u0103r\xE2t repede.")}},{label:"Alege din 24",run:async()=>{u(h,d,o[20]);let x=[2,13,7,17,4,22,9,15,0,19,11,6,20,14];for(let R of x)await v(h,d,o[R],.17);await g(o[14]),h.classList.add("hidden"),n.status("24 de op\u021Biuni: log\u2082(24 + 1) = <b>4,6</b>, de 2,3 ori mai mult. \u0218i te mai \xEEntrebi \u0219i dac\u0103 ai ales bine.")}},{label:"Grupeaz\u0103 pe categorii",run:async()=>{f||(_(!0),await it(.7)),u(h,d,c[2]),await v(h,d,c[1],.3),await v(h,d,c[0],.3);let x=o.filter((R,E)=>p[E]===0);for(let R of[x[1],x[3],x[2]])await v(h,d,R,.24);await g(x[2]),h.classList.add("hidden"),n.status("\u0218tii c\u0103 vrei comedie? Te ui\u021Bi doar la 6: log\u2082(6 + 1) = <b>2,8</b> \xEEn loc de 4,6.")}}];let y=ft(i.userData.app,".hk-seg span");function _(x){f=x,m(x),a.element.textContent=x?"4 categorii \xD7 6":"24 de op\u021Biuni",le(i.userData.app,".hk-n").textContent=x?"4 categorii":"24 de titluri",y.forEach((R,E)=>R.classList.toggle("on",E===(x?1:0)))}return n.onTap=(x,R)=>{if(n.busy)return;if(x==="all"||x==="genres"){_(x==="genres"),n.status(x==="genres"?"Pe genuri: alegi \xEEnt\xE2i raftul, apoi doar din 6. log\u2082(6 + 1) = <b>2,8</b>.":"Toate 24 la gr\u0103mad\u0103: log\u2082(24 + 1) = <b>4,6</b>.");return}if(x!=="pick")return;let E=i.userData.app.contains(R);ft(E?i.userData.app:t.userData.app,".pc").forEach(w=>w.classList.toggle("picked",w===R)),n.status(`Ai ales \u201E<b>${R.textContent.trim()}</b>\u201D din ${E?f?"6 (un singur gen)":"24":"3"}. C\xE2t \u021Bi-a luat?`)},n.reset=()=>{_(!1),ft(i.userData.app,".pc").concat(ft(t.userData.app,".pc")).forEach(x=>x.classList.remove("picked")),[l,h].forEach(x=>x.classList.add("hidden")),n.status("")},n}var lb=["Biblioteca Jude\u021Bean\u0103 a anun\u021Bat ieri c\u0103, \xEEncep\xE2nd cu 1 martie, programul de lucru se","schimb\u0103 pentru toate sec\u021Biile. Conducerea institu\u021Biei a explicat c\u0103 decizia vine dup\u0103","un sondaj f\u0103cut \xEEn r\xE2ndul cititorilor, care au cerut mai multe ore \xEEn weekend. Astfel,","biblioteca va fi deschis\u0103 \u0219i s\xE2mb\u0103ta, \xEEntre orele 10 \u0219i 14, iar \xEEn timpul s\u0103pt\u0103m\xE2nii","programul se prelunge\u0219te p\xE2n\u0103 la ora 20. Duminica institu\u021Bia r\u0103m\xE2ne \xEEnchis\u0103. Tot de","la 1 martie se deschide o sal\u0103 de lectur\u0103 nou\u0103, la etajul al doilea, cu 40 de locuri","\u0219i prize la fiecare mas\u0103. Cititorii pot \xEEmprumuta de acum c\u0103r\u021Bi \u0219i din aplica\u021Bia","bibliotecii, f\u0103r\u0103 s\u0103 mai treac\u0103 pe la ghi\u0219eu. Pentru persoanele cu deficien\u021Be de","vedere a fost extins\u0103 colec\u021Bia de c\u0103r\u021Bi audio. \xCEnscrierea se face la ghi\u0219eul de la","intrare, cu buletinul \u0219i o fotografie, \u0219i dureaz\u0103 \xEEn jur de cinci minute. Pentru elevi","\u0219i studen\u021Bi, abonamentul r\u0103m\xE2ne gratuit. Reprezentan\u021Bii bibliotecii spun c\u0103 noul","program va fi evaluat dup\u0103 trei luni \u0219i ajustat \xEEn func\u021Bie de num\u0103rul de vizitatori.","Detalii suplimentare se g\u0103sesc pe pagina institu\u021Biei \u0219i la avizierul de la intrare."],ub=`<h1>Biblioteca e deschis\u0103 \u0219i s\xE2mb\u0103ta</h1>
  <p class="lead"><b>Pe scurt:</b> program nou de la 1 martie, mai multe ore \xEEn weekend.</p>
  <h3>Program</h3><ul><li><b>Luni\u2013vineri:</b> 8\u201320</li><li><b>S\xE2mb\u0103t\u0103:</b> 10\u201314</li><li><b>Duminic\u0103:</b> \xEEnchis</li></ul>
  <h3>Ce e nou</h3><ul><li><b>Sal\u0103 de lectur\u0103</b> la etajul 2, 40 de locuri</li><li><b>\xCEmprumut din aplica\u021Bie</b>, f\u0103r\u0103 ghi\u0219eu</li><li><b>C\u0103r\u021Bi audio</b> pentru deficien\u021Be de vedere</li></ul>
  <h3>Cum te \xEEnscrii</h3><ul><li><b>Buletin + o poz\u0103</b>, la intrare</li><li><b>Gratuit</b> pentru elevi \u0219i studen\u021Bi</li><li><b>5 minute</b>, pe loc</li></ul>`;function zp(){let n=Gt({...jo("fpattern"),theme:"origami",podium:!1,lift:1,view:{pos:[0,8.6,29.5],target:[0,8.3,0]}}),e=_p(n,{sheets:[[30,.3,11,2,-.38,.4,0,16052198],[26,.3,9.5,2.3,-.08,.2,.03,15910064],[21,.3,8,2.4,.22,0,-.025,12178406],[16,.3,6.5,2.4,.52,-.3,.02,13230020],[11,.33,5,2.4,.835,-.6,0,16447473]],screen:{n:10,pw:2.6,h:12,depth:1.3,x:2.4,z:-6.5,col:16513266},rocks:[[2.2,-12,3,16183784,.7],[1.3,-9.2,5,15910064,.8],[1.8,16.5,2.5,12178406,.7],[1,14.2,5.2,16447473,.9]],cranes:[[-9,15,-3,1.3,15167313,.4],[16,17,-5,1.1,16447473,-2.6],[-3,19,-6,.9,4020864,.9],[19,8.5,0,.9,15910064,-2.2]],planes:[[-12,9,2,.9,12178406,.3],[11,20,-7,.8,16447473,-.5]]});n.update=f=>e.update(f,n.here),n.enter=()=>e.enter();let t=sa({w:820,h:510,floor:7.4,app:"Safari"});t.position.set(2.4,7.4,-.8),n.group.add(t),t.userData.desk.innerHTML=tr({url:"ziarul-local.ro/oras/biblioteca",cls:"fw",body:`<div class="art">
      <div class="col">
        <div class="vA fade"><h1>Biblioteca Jude\u021Bean\u0103 \xEE\u0219i schimb\u0103 programul de la 1 martie</h1>${lb.map((f,v)=>`<div class="ln" style="width:${[100,99,97,100,98,99,96,100,98,99,97,100,74][v]}%">${f}</div>`).join("")}</div>
        <div class="vB fade hidden">${ub}</div>
        <canvas class="heat fade hidden"></canvas><div class="eye hidden"></div>
      </div>
      <aside><div class="ad">Publicitate</div><div class="more"><b>Cite\u0219te \u0219i</b><span>Parcul central, renovat</span><span>Concert \xEEn pia\u021B\u0103, vineri</span><span>Noile linii de autobuz</span></div></aside>
    </div>`});let i=le(t.userData.desk,".col"),s=le(i,".vA"),a=le(i,".vB"),r=le(i,".heat"),o=le(i,".eye"),c=f=>{r.width=i.offsetWidth,r.height=i.offsetHeight;let v=r.getContext("2d");v.clearRect(0,0,r.width,r.height);for(let[g,u,y,_]of f){let x=v.createRadialGradient(g,u,0,g,u,y);x.addColorStop(0,`rgba(232,74,39,${_})`),x.addColorStop(1,"rgba(232,74,39,0)"),v.fillStyle=x,v.fillRect(g-y,u-y,2*y,2*y)}},l=(f,v=0,g=0)=>{let u=Mn(i,f);return{x:u.x-f.offsetWidth/2+f.offsetWidth*v,y:u.y+g}},h=()=>{let f=[],v=ft(s,".ln"),g=le(s,"h1");for(let u=.02;u<=.98;u+=.06){let y=l(g,u);f.push([y.x,y.y,34,.32])}for(let u=.02;u<=.85;u+=.07){let y=l(v[0],u);f.push([y.x,y.y,26,.26-u*.12])}for(let u=.02;u<=.5;u+=.07){let y=l(v[3],u);f.push([y.x,y.y,24,.22-u*.15])}return v.forEach((u,y)=>{let _=l(u,.02);f.push([_.x+14,_.y,24,.3-y*.01],[_.x+44,_.y,16,.1])}),f},d=()=>{let f=[];return ft(a,"h1, h3").forEach(v=>{for(let g=.05;g<=.95;g+=.15){let u=l(v,g);f.push([u.x,u.y,28,.3])}}),ft(a,"li b, .lead b").forEach(v=>{let g=Mn(i,v);f.push([g.x-10,g.y,26,.3],[g.x+20,g.y,20,.18])}),f},p=async f=>{o.style.left=`${f[0].x}px`,o.style.top=`${f[0].y}px`,o.classList.remove("hidden"),r.style.transition=`opacity ${f.length*.28}s linear`,r.classList.remove("hidden");for(let v=1;v<f.length;v++)await on(o,f[v].x,f[v].y,.28);o.classList.add("hidden"),r.style.transition=""},m="A";return n.actions=[{label:"Unde se uit\u0103 ochii",run:async()=>{m!=="A"&&(a.classList.add("hidden"),r.classList.add("hidden"),s.classList.remove("hidden"),m="A",await it(.35)),c(h());let f=ft(s,".ln"),v=le(s,"h1");await p([l(v,.02),l(v,.5),l(v,.95),l(f[3],.02),l(f[3],.5),l(f[6],.02),l(f[9],.03),l(f[12],.02)]),n.status("Ochii citesc titlul, o parte din r\xE2ndul 4, apoi doar <b>marginea din st\xE2nga</b>. Mijlocul paginii r\u0103m\xE2ne aproape necitit.")}},{label:"Scrie pentru scanare",run:async()=>{r.classList.add("hidden"),s.classList.add("hidden"),await it(.35),m="B",a.classList.remove("hidden"),await it(.4),c(d());let f=[l(le(a,"h1"),.02),l(le(a,"h1"),.8),l(le(a,".lead"),.02)];ft(a,"h3").forEach(v=>{let g=v.nextElementSibling.children;f.push(l(v,.02),l(g[0],.25),l(g[2],.05))}),await p(f),n.status("Cu subtitluri \u0219i <b>cuvinte-cheie la \xEEnceputul r\xE2ndului</b>, ochii se opresc la fiecare sec\u021Biune, nu doar la primul r\xE2nd.")}},{label:"Ascunde privirea",run:async()=>{r.classList.add("hidden"),await it(.3),n.status("")}}],n.reset=()=>{m="A",s.classList.remove("hidden"),a.classList.add("hidden"),r.classList.add("hidden"),o.classList.add("hidden"),n.status("")},n}var Nu=n=>({...Li[n]}),Op=(n,e=1)=>n.toFixed(e).replace(".",",");function ls(n){n.insertAdjacentHTML("beforeend",Ip);let e=n.lastElementChild;return e.classList.add("hidden","fade"),{el:e,async tap(t,i=.45){let s=Mn(n,t);return e.classList.contains("hidden")&&(e.style.left=`${s.x+40}px`,e.style.top=`${s.y+160}px`,e.classList.remove("hidden")),await on(e,s.x,s.y,i,ot.outCubic),e.classList.add("down"),Ii(n,s.x,s.y),await aa(t),e.classList.remove("down"),s},hide(){e.classList.add("hidden")}}}var cs=[["E\u0219ti sigur c\u0103 vrei s\u0103 pleci?","\xCE\u021Bi vom sim\u021Bi lipsa.","R\u0103m\xE2n","Continu\u0103"],["De ce pleci?","Alege un motiv (obligatoriu).","Trimite","Prea scump"],["Ofert\u0103: 3 luni la jum\u0103tate de pre\u021B!","Doar azi, doar pentru tine.","Accept oferta","Nu, mul\u021Bumesc"],["Vei pierde 128 de filme salvate","Lista ta va fi \u0219tears\u0103 definitiv.","P\u0103strez lista","\xCEn\u021Beleg"],["Confirm\u0103 parola","\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022","Anuleaz\u0103","Confirm\u0103"],["Sigur? Al\u021Bii economisesc cu noi.","Doar 1,60 lei pe zi.","R\u0103m\xE2n membru","Nu, prefer s\u0103 pl\u0103tesc mai mult"],["Anularea se face telefonic","Luni\u2013vineri, 9\u201317. Timp de a\u0219teptare: 12 min.","\xCEnchide","Am sunat"],["Abonament anulat","R\u0103m\xE2ne activ p\xE2n\u0103 pe 31 decembrie.","","OK"]];function Fp(){let n=Gt({...Nu("dark"),theme:"neon",podium:!1,lift:1,view:{pos:[0,8.2,29],target:[0,8,0]}}),e=Xo(n,{base:[32,.3,13,2.5,-.38,.5],blocks:[[7.4,1.23,4.4,-1.6,.2,16727509,"#ff3dd5"],[7.4,1.23,4.4,6.6,.2,4057343,"#3de8ff"]],wall:{w:120,h:40,x:2.5,z:-7},frame:{w:20,h:15.5,pos:[2.5,8.6,-6.8]},circle:{r:2.6,pos:[16.5,13.5,-6.6]},maze:{pos:[16.5,5.6,-6.6],lines:[[[-2.5,2.5],[2.5,2.5],[2.5,-1.5]],[[2.5,-2.5],[-2.5,-2.5],[-2.5,1.5]],[[-1.5,1.5],[1.5,1.5],[1.5,-1.5],[-.5,-1.5]],[[-1.5,1.5],[-1.5,-.5]],[[-.5,.5],[.5,.5],[.5,-.5]]]}}),t=pn({w:260,h:540,dark:!0});t.position.set(-1.6,7.2,.2),t.rotation.y=.1;let i=pn({w:260,h:540});i.position.set(6.6,7.2,.2),i.rotation.y=-.1,n.group.add(t,i);let s=n.lbl("Abonament","lbl tag");s.position.set(-1.6,14.4,.2);let a=n.lbl("Site de \u0219tiri","lbl tag");a.position.set(6.6,14.4,.2),n.group.add(s,a);let r=fn('<div class="w-k">Pa\u0219i</div><div class="dp-row"><span>Abonare</span><b class="c-in">\u2013</b></div><div class="dp-row"><span>Dezabonare</span><b class="c-out">\u2013</b></div><div class="dp-note"></div>',220,150);r.position.set(-11,4.2,1.4),n.group.add(r);let o=le(r.userData.node,".c-in"),c=le(r.userData.node,".c-out"),l=le(r.userData.node,".dp-note"),h=t.userData.app;h.innerHTML=`<div class="sp">
    <div class="sp-h"><b>StreamPlus</b></div>
    <div class="sp-hero"><div class="sp-k">PREMIUM</div><div class="sp-t">Toate filmele.<br>F\u0103r\u0103 reclame.</div><div class="sp-p">49 lei / lun\u0103</div></div>
    <div class="btn-ios sub" data-act="0">Aboneaz\u0103-te</div>
    <div class="sp-f">Po\u021Bi anula oric\xE2nd.*</div>
    <div class="sp-manage" data-tap="manage">Gestioneaz\u0103 abonamentul</div>
    <div class="sp-ok sheet down" data-tap="okclose"><div class="ok-c">\u2713</div><b>Abonament activ</b><span>Bun venit \xEEn StreamPlus.</span></div>
    <div class="dim hidden fade"></div>
    <div class="alert hidden"><div class="a-t"></div><div class="a-m"></div><div class="a-b"><span class="strong a1" data-tap="a1"></span><span class="a2" data-tap="a2"></span></div></div>
  </div>`;let d=ls(h),p=le(h,".sp-ok"),m=le(h,".dim"),f=le(h,".alert"),v=le(h,".sub"),g=le(h,".sp-manage"),u=i.userData.app;u.innerHTML=`<div class="nw">
    <div class="nw-h"><b>\u0219tiri</b><span>.ro</span></div>
    <div class="nw-img"></div><div class="nw-t">Ora\u0219ul prime\u0219te 40 de autobuze electrice</div>
    <div class="nw-l"></div><div class="nw-l"></div><div class="nw-l s"></div><div class="nw-l"></div><div class="nw-l s"></div>
    <div class="dim hidden fade"></div>
    <div class="ck sheet down"><b>Respect\u0103m confiden\u021Bialitatea ta</b><p>Folosim cookie-uri pentru a-\u021Bi oferi o experien\u021B\u0103 mai bun\u0103 \u0219i pentru reclame personalizate.</p>
      <div class="ck-b"><div class="btn-ios acc" data-tap="acc">Accept tot</div><div class="btn-ios gray ref hidden fade" data-tap="ref">Refuz tot</div></div><div class="ck-s" data-tap="set">Set\u0103ri</div></div>
    <div class="ck-set sheet down"><b>Set\u0103ri cookie-uri</b>
      ${["Reclame personalizate","Analiz\u0103 \u0219i statistici","Parteneri (127)","M\u0103surarea reclamelor","Re\u021Bele sociale"].map(V=>`<div class="ck-row"><span>${V}</span><div class="sw on" data-tap="cksw"><i></i></div></div>`).join("")}
      <div class="ck-save" data-tap="save">Salveaz\u0103 alegerile</div><div class="btn-ios acc" data-tap="acc">Accept tot</div></div>
  </div>`;let y=ls(u),_=le(u,".ck"),x=le(u,".dim"),R=le(u,".acc"),E=le(u,".ref"),w=le(u,".ck-s"),S="start",M=0,b=()=>{p.classList.add("down"),m.classList.add("hidden"),f.classList.add("hidden"),S="start"};n.actions=[{label:"Aboneaz\u0103-te",run:async()=>{b(),await d.tap(v),p.classList.remove("down"),S="in",o.textContent="1 click",await it(.5),d.hide(),clearTimeout(M),M=setTimeout(()=>p.classList.add("down"),2e3),n.status("Abonare: <b>un click</b>. Butonul e mare, colorat, chiar \xEEn fa\u021Ba ta.")}},{label:"Dezaboneaz\u0103-te",run:async()=>{p.classList.add("down"),await it(.3),await d.tap(g),m.classList.remove("hidden");for(let V=0;V<cs.length;V++){let[O,j,ne,ue]=cs[V];f.classList.add("hidden"),await it(.18),le(f,".a-t").textContent=O,le(f,".a-m").textContent=j;let ye=le(f,".a1"),Se=le(f,".a2");ye.textContent=ne,ye.style.display=ne?"":"none",Se.textContent=ue,Se.className=`a2 ${V===cs.length-1?"strong":"weak"}`,f.classList.remove("hidden"),c.textContent=`pas ${V+1} / 8`,l.textContent="",await it(.35),await d.tap(Se,.3),await it(.12)}f.classList.add("hidden"),m.classList.add("hidden"),d.hide(),S="out",c.textContent="8 pa\u0219i",l.textContent="",n.status("Dezabonare: <b>8 pa\u0219i</b>, cu \xEEntreb\u0103ri, reduceri \u0219i sentimente de vin\u0103. Se nume\u0219te <b>roach motel</b>: intri u\u0219or, ie\u0219i greu.")}},{label:"Banner de cookies",run:async()=>{E.classList.add("hidden"),w.style.display="",R.classList.remove("even"),x.classList.remove("hidden"),_.classList.remove("down"),await it(.5),await y.tap(R),n.status("\u201EAccept\u201D e mare, portocaliu, la mijloc. \u201ERefuz\u201D nu exist\u0103: e ascuns sub un link mic, gri, numit \u201ESet\u0103ri\u201D.")}},{label:"Varianta corect\u0103",run:async()=>{x.classList.remove("hidden"),_.classList.remove("down"),y.hide(),w.style.display="none",R.classList.add("even"),E.classList.remove("hidden"),await it(.5),n.status("Corect (GDPR): <b>Accept</b> \u0219i <b>Refuz</b> la fel de mari, la fel de vizibile. Alegi tu, nu designul.")}}];let P=le(u,".ck-set"),U=-1,z=0,D=V=>{let[O,j,ne,ue]=cs[V];le(f,".a-t").textContent=O,le(f,".a-m").textContent=j;let ye=le(f,".a1"),Se=le(f,".a2");ye.textContent=ne,ye.style.display=ne?"":"none",Se.textContent=ue,Se.className=`a2 ${V===cs.length-1?"strong":"weak"}`,f.classList.remove("hidden"),c.textContent=`pas ${V+1} / 8`,l.textContent=""},k=()=>{U=-1,f.classList.add("hidden"),m.classList.add("hidden")},F=()=>{_.classList.add("down"),P.classList.add("down"),x.classList.add("hidden")};return n.onTap=V=>{if(!n.busy){if(V==="okclose"){clearTimeout(M),p.classList.add("down");return}if(V==="news"){if(!_.classList.contains("down")||!P.classList.contains("down"))return;n.openNews(),n.status("Ai deschis site-ul de \u0219tiri. \xCEncearc\u0103 s\u0103 <b>refuzi</b> cookie-urile.")}else if(V==="manage")p.classList.add("down"),m.classList.remove("hidden"),U=0,D(0),n.status("\xCEncearc\u0103 s\u0103 anulezi. Op\u021Biunea de ie\u0219ire e mereu cea <b>mic\u0103 \u0219i gri</b>.");else if(V==="a2"&&U>=0){if(U++,U<cs.length){f.classList.add("hidden"),setTimeout(()=>D(U),160);return}k(),S="out",c.textContent="8 pa\u0219i",l.textContent="",n.status("Ai reu\u0219it: <b>8 pa\u0219i</b> ca s\u0103 pleci, fa\u021B\u0103 de <b>1</b> ca s\u0103 intri.")}else if(V==="a1"&&U>=0){if(U===1){f.classList.remove("shake"),f.offsetWidth,f.classList.add("shake"),n.status("\u201ETrimite\u201D f\u0103r\u0103 motiv nu merge: motivul e <b>obligatoriu</b>.");return}let O=U+1;k(),c.textContent=`pas ${O} / 8`,l.textContent="Abonamentul continu\u0103.",n.status(`Ai ap\u0103sat butonul mare \u0219i \xEEngro\u0219at, \u201E${cs[O-1][2]}\u201D: <b>abonamentul continu\u0103</b>. Exact asta voia designul.`)}else if(V==="acc")z++,F(),n.status(`<b>Accept tot</b>: ${z===1?"o singur\u0103 atingere":`${z} atingeri`}. Datele tale pleac\u0103 la 127 de parteneri.`);else if(V==="ref")F(),n.status("<b>Refuz tot</b>: o atingere, la fel de u\u0219or ca acceptul. A\u0219a cere GDPR.");else if(V==="set")z++,_.classList.add("down"),P.classList.remove("down"),n.status("Ca s\u0103 refuzi: deschizi \u201ESet\u0103ri\u201D \u0219i opre\u0219ti pe r\xE2nd fiecare comutator. Num\u0103r\u0103 atingerile.");else if(V==="cksw")z++;else if(V==="save"){z++;let O=ft(P,".sw.on").length;F(),n.status(O?`Salvat, dar ${O} comutatoare au r\u0103mas pornite.`:`Refuzat, dup\u0103 <b>${z} atingeri</b>. Acceptul cerea una singur\u0103.`)}}},P.addEventListener("click",V=>{let O=V.target.closest(".sw");O&&O.classList.toggle("on")}),n.openNews=()=>{!_.classList.contains("down")||!P.classList.contains("down")||(z=0,ft(P,".sw").forEach(V=>V.classList.add("on")),x.classList.remove("hidden"),_.classList.remove("down"))},n.update=V=>e.update(V,n.here),n.enter=()=>e.enter(),n.reset=()=>{b(),d.hide(),y.hide(),k(),o.textContent="\u2013",c.textContent="\u2013",l.textContent="",F(),E.classList.add("hidden"),w.style.display="",R.classList.remove("even"),z=0,n.status("")},n}var db=["Ana","Radu","Ioana","Mihai","Elena","Vlad","Maria","Andrei","Sara","Tudor"];var hb=["#d9d3c7","#c9d1da","#dcd6cb","#cfd6cc","#d6cfd6","#d3d9df"];function Hp(){let n=Gt({...Nu("feed"),theme:"acril",podium:!1,lift:1,view:{pos:[0,8.2,29],target:[0,8,0]}}),e=Vo(n,{slabs:[[28,.76,11,2,-.15,.8,.1],[7.4,.77,4.6,3.6,.615,.2,.45]],stream:[{x:12.8,z:-2.5,n:9,w:5.2,d:3.4,y0:1.2,y1:21,speed:.045},{x:-3.6,z:-5.5,n:8,w:4.4,d:3,y0:1.2,y1:19,speed:.035}],ribbon:{y:24,z:-17,len:90,r:1.5,amp:2},drops:[[20,5,-6,1],[-12,15.5,-9,.7],[7,23,-11,.6],[24,16,-10,.85],[-14,3.5,-4,.8]],caustics:{w:38,d:20,x:2,z:6}}),t=pn({w:270,h:560,dark:!0});t.position.set(3.6,7.4,.2),n.group.add(t);let i=fn('<div class="w-k">Timp \xEEn aplica\u021Bie</div><div class="w-big"><span class="fd-min">0</span><small>min</small></div><div class="fd-sub">Clipuri v\u0103zute: <span class="fd-n">0</span></div>',220,132);i.position.set(-8.2,4.4,1.6),n.group.add(i);let s=t.userData.app;s.classList.add("tt"),s.innerHTML=`<div class="fd-view tap"><div class="fd-list"></div></div>
    <div class="tt-top"><span>Urm\u0103ri\u021Bi</span><b>Pentru tine</b></div>
    <div class="fd-tab"><i class="t1 on" data-tap="tab"><em>Acas\u0103</em></i><i class="t2" data-tap="tab"><em>Prieteni</em></i><span class="tt-plus">+</span><i class="t3" data-tap="tab"><span class="badge-r zero">0</span><em>Inbox</em></i><i class="t4" data-tap="tab"><em>Profil</em></i></div>
    <div class="banner up" data-tap="banner"><div class="b-ic tt-nic"><svg viewBox="0 0 24 24"><path d="M14 3h3c.3 2.2 1.8 3.7 4 4v3c-1.5 0-2.9-.5-4-1.2V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 3 2.8z"/></svg></div><div class="b-tx"><b>Clipuri <em>acum</em></b>Ana a apreciat clipul t\u0103u.</div></div>`;let a=le(s,".fd-list"),r=le(s,".badge-r"),o=le(s,".banner"),c=le(i.userData.node,".fd-min"),l=le(i.userData.node,".fd-n"),h=464,d=N=>N>=1e3?`${(N/1e3).toFixed(1).replace(".",",").replace(",0","")}K`:N,p=[{img:"f0",fx:"clock",top:"POV: ai zis \u201E\xEEnc\u0103 un clip \u0219i m\u0103 culc\u201D",user:"andrei.doarunclip",desc:"cine mai e treaz?",sound:"sunet original - andrei"},{img:"f6",fx:"battery",top:"Bateria la 1% \u0219i eu tot dau scroll",user:"ioana.studiaza",desc:"prioritati #sesiune",sound:"sunet original - ioana"},{img:"f7",fx:"loading",top:"Wi-Fi-ul din c\u0103min cu o sear\u0103 \xEEnainte de prezentare",user:"radu_camin",desc:"de ce mereu atunci",sound:"muzica de asteptare"},{img:"f1",fx:"shake",top:"Eu dup\u0103 a 4-a cafea din sesiune",user:"maria.cafea",desc:"ma simt bine, promit",sound:"sunet original - maria"},{img:"",fx:"viral",top:"C\xE2t credeam c\u0103 stau pe TikTok vs. c\xE2t stau de fapt",user:"vlad.scroll",desc:"nu ma judecati",sound:"sunet viral - vlad"},{img:"shop",fx:"popup",top:"C\xE2nd vrei s\u0103 te dezabonezi de la o aplica\u021Bie",user:"elena.ux",desc:"dark patterns in viata reala",sound:"sunet original - elena"},{img:"f2",fx:"zoom",top:"Profu: \u201EPrezentarea are 5 minute.\u201D Eu, cu 40 de slide-uri:",user:"tudor.prezinta",desc:"mai am doar putin",sound:"muzica dramatica"},{img:"f5",fx:"nobody",top:"Nimeni:<br>Algoritmul la 2 noaptea: \u201E\xEEnc\u0103 300 de clipuri cu pisici?\u201D",user:"sara.noaptea",desc:"de unde stie",sound:"sunet original - sara"}],m=N=>({clock:'<div class="tt-clock"><b>03:4<i></i></b><span>ora ta de culcare: 23:00</span></div>',battery:'<div class="tt-batt"><i></i><b>1%</b></div>',loading:'<div class="tt-load"><i></i><span>Se \xEEncarc\u0103...</span></div>',viral:'<div class="tt-vs"><div><small>credeam</small><b>5 min</b></div><div><small>de fapt</small><b class="tt-up">3 h 12 min</b></div></div>',popup:'<div class="tt-pops"><div>Sigur vrei s\u0103 pleci?</div><div>Chiar sigur?</div><div>Ultima ofert\u0103: -50%!</div><div>Ne pare r\u0103u s\u0103 te vedem plec\xE2nd...</div></div>',nobody:"",zoom:"",shake:""})[N],f=[],v={},g=!1,u=N=>{let A=f[N%p.length],ee=v[N%p.length+1]||{},q=A?{img:"",fx:"video",top:"",user:ee.user||db[N%10].toLowerCase(),desc:ee.desc||"",sound:ee.sound||"sunet original",video:A}:p[N%p.length],he=q.fx==="viral",re=document.createElement("div");re.className=`fd-p tt-clip fx-${q.fx}${he?" sup":""}`,re.style.top=`${N*h}px`;let Te=he?412e3+N:2100+N*3779%48e3,be=q.video?`<video class="fd-img tt-vid" src="${q.video}" muted loop playsinline preload="auto"></video><div class="tt-snd${g?" on":""}"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w1" d="M16 9a4 4 0 0 1 0 6"/><path class="x" d="M16 9l5 6M21 9l-5 6"/></svg></div>`:`<div class="fd-img" style="${q.img?`background-image:url(img/${q.img}.jpg)`:""}"></div>`;return re.innerHTML=`${be}${q.video?"":`${m(q.fx)}<div class="tt-meme">${q.top}</div>`}
      <div class="tt-side"><i class="tt-av" style="background:${hb[(N+2)%6]}"><em>+</em></i>
        <div class="fd-likes" data-n="${Te}"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3.1 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 3 1.5-1.9 3.1-3 5.2-3 3.7 0 5.9 3.8 4.4 7.2C19.5 16.4 12 21 12 21z"/></svg><span>${d(Te)}</span></div>
        <div class="tt-b"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg><span>${d(120+N*131%2900)}</span></div>
        <div class="tt-b"><svg viewBox="0 0 24 24"><path d="M14 4l7 7-7 7v-4c-5 0-8 1.5-10 5 .5-5 3-9.5 10-10z"/></svg><span>${d(40+N*71%900)}</span></div>
        <i class="tt-disc" style="background-image:url(img/${q.img||"f2"}.jpg)"></i></div>
      <div class="tt-cap"><b>@${q.user}</b>${q.desc?`<div>${q.desc}</div>`:""}<small><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span><span>${q.sound}</span></span></small></div>
      <div class="tt-prog"><i></i></div>`,re},y=0,_=1/0,x=0,R=0,E=0,w=0,S=!1,M=0,b=()=>{S=!1,M++},P=document.createElement("div");P.className="fd-end",P.style.height=`${h}px`,P.innerHTML='<div class="ok-c">\u2713</div><b>Ai v\u0103zut tot ce e nou</b><span>Clipurile din ultimele 3 zile</span>';let U=()=>{let N=Math.ceil((y+700)/h);for(;x<Math.min(N,_);)a.appendChild(u(x++));_!==1/0&&!P.parentNode&&(P.style.top=`${_*h}px`,a.appendChild(P))},z=()=>{a.style.transform=`translateY(${-y}px)`,U(),w=Math.max(w,Math.floor((y+h*.5)/h)+1),l.textContent=Math.min(w,_===1/0?w:_),c.textContent=Math.round(w*.6),D()},D=()=>{let N=Math.round(y/h);a.querySelectorAll("video").forEach(A=>{let ee=n.here&&Math.round(parseFloat(A.parentNode.style.top)/h)===N;if(A.muted=!g,ee&&A.paused&&A.play().catch(()=>{A.muted=!0,A.play().catch(()=>{})}),ee&&!A.dataset.audioCheck){A.dataset.audioCheck="1";let q=()=>{if(A.currentTime<.6)return;A.removeEventListener("timeupdate",q),(A.webkitAudioDecodedByteCount===0||A.audioTracks&&A.audioTracks.length===0)&&A.parentNode.querySelector(".tt-snd")?.remove()};A.addEventListener("timeupdate",q)}else!ee&&!A.paused&&A.pause()})},k=location.protocol==="file:"?"":`?${Date.now()}`,F=new Promise(N=>{let A=document.createElement("script");A.src=`video/clipuri.js${k}`,A.onload=()=>N(window.CLIPURI||{}),A.onerror=()=>N({}),document.head.appendChild(A)}),V=N=>new Promise(A=>{let ee=document.createElement("video");ee.muted=!0,ee.preload="metadata",ee.onloadedmetadata=()=>{A(N),ee.removeAttribute("src"),ee.load()},ee.onerror=()=>A(null),ee.src=N+k});Promise.all([F,...p.map((N,A)=>V(`video/${A+1}.mp4`))]).then(([N,...A])=>{Object.assign(v,N),A.forEach((ee,q)=>{f[q]=ee}),A.some(Boolean)&&(a.innerHTML="",x=0,P.remove(),z())});let O=()=>_===1/0?1/0:_*h,j=!1,ne=null,ue=()=>{let N=Math.min(O(),Math.round(y/h)*h),A=y;if(!(Math.abs(N-A)<1))return ne=ht(.28,ee=>{y=A+(N-A)*ee,z()},ot.outCubic),ne},ye=!1;n.update=N=>{e.update(N,n.here),n.here!==ye&&(ye=n.here,D()),E&&(y+=E*N,j&&(E*=Math.exp(-3.2*N),Math.abs(E)<60&&(E=0,j=!1,ue())),y>=O()&&(y=O(),E=0),y<=0&&(y=0,E=0),z())};let Se=le(s,".fd-view"),X=null,de=!1,Pe=N=>{y=Math.max(0,Math.min(O(),y+N)),z()};Se.addEventListener("wheel",N=>{if(N.preventDefault(),N.stopPropagation(),n.busy)return;S&&b(),j=!1,E=0;let A=performance.now();if(Math.abs(N.deltaY)<4||A<me)return;me=A+550;let ee=y,q=Math.max(0,Math.min(O(),(Math.round(y/h)+Math.sign(N.deltaY))*h));ht(.35,he=>{y=ee+(q-ee)*he,z()},ot.outCubic)},{passive:!1});let me=0;Se.addEventListener("pointerdown",N=>{n.busy||(S&&b(),X={last:N.clientY,t:performance.now(),v:0,target:N.target,x:N.clientX,y:N.clientY},de=!1,j=!1,E=0,Se.setPointerCapture(N.pointerId),N.stopPropagation())}),Se.addEventListener("pointermove",N=>{if(!X)return;let A=Se.getBoundingClientRect(),ee=Se.offsetHeight/Math.max(1,A.height),q=(N.clientY-X.last)*ee,he=performance.now(),re=Math.max(1,he-X.t)/1e3;X.v=-q/re,X.last=N.clientY,X.t=he,X.total=(X.total||0)+Math.abs(q),X.total>6&&(de=!0),Pe(-q)});let fe=(N,A)=>{N.classList.contains("liked")!==A&&(N.classList.toggle("liked",A),N.lastChild.textContent=d(+N.dataset.n+(A?1:0)),N.classList.remove("pop"),N.offsetWidth,N.classList.add("pop"))},ge={t:0,clip:null},Ae=(N,A,ee)=>{let q=N.getBoundingClientRect(),he=N.offsetWidth/Math.max(1,q.width),re=document.createElement("div");re.className="tt-heart",re.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3.1 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 3 1.5-1.9 3.1-3 5.2-3 3.7 0 5.9 3.8 4.4 7.2C19.5 16.4 12 21 12 21z"/></svg>',re.style.left=`${(A-q.left)*he}px`,re.style.top=`${(ee-q.top)*he}px`,re.style.setProperty("--rot",`${Math.round((Math.random()-.5)*40)}deg`),N.append(re),setTimeout(()=>re.remove(),900)},Ge=(N,A,ee)=>{if(N.closest(".tt-snd")){g=!g,a.querySelectorAll(".tt-snd").forEach(Te=>Te.classList.toggle("on",g)),D(),n.status(g?"Sunet pornit.":"Sunet oprit.");return}let q=N.closest(".fd-likes");if(q){let Te=!q.classList.contains("liked");fe(q,Te),n.status(Te?"O inim\u0103 dat\u0103. Autorul prime\u0219te o notificare \u0219i <b>revine \xEEn aplica\u021Bie</b>.":"Inima retras\u0103.");return}let he=N.closest(".tt-clip");if(!he)return;let re=performance.now();ge.clip===he&&re-ge.t<380?(Ae(he,A,ee),fe(le(he,".fd-likes"),!0),n.status("Dublu-click pe clip = <b>inim\u0103</b>. Un gest mic, rapid, care \xEE\u021Bi d\u0103 o mic\u0103 recompens\u0103."),ge={t:0,clip:null}):ge={t:re,clip:he}},ie=N=>{X&&(de&&Math.abs(X.v)>200&&performance.now()-X.t<80?(E=Math.max(-1800,Math.min(1800,X.v)),j=!0):ue(),!de&&N.type==="pointerup"&&Ge(X.target,X.x,X.y),X=null)};return Se.addEventListener("pointerup",ie),Se.addEventListener("pointercancel",ie),n.onTap=(N,A)=>{if(N==="tab")if(ft(s,".fd-tab i").forEach(ee=>ee.classList.toggle("on",ee===A)),A.classList.contains("t3")){let ee=R;R=0,r.classList.add("zero"),o.classList.add("up"),n.status(ee?`Ai deschis notific\u0103rile: <b>${ee}</b> ${ee===1?"reac\u021Bie":"reac\u021Bii"}. Bulina dispare, curiozitatea a fost pl\u0103tit\u0103.`:"Nicio notificare nou\u0103.")}else n.status("");else N==="banner"&&(o.classList.add("up"),n.status("Ai ap\u0103sat pe notificare: aplica\u021Bia te-a adus <b>\xEEnapoi</b>."))},z(),n.actions=[{label:"Scroll",run:async()=>{if(S){b(),n.status(`Te-ai oprit dup\u0103 <b>${w}</b> clipuri. Feedul ar fi mers la nesf\xE2r\u0219it.`);return}if(_!==1/0&&y>=O()-1){let A=y;await ht(.3,ee=>{y=A+Math.sin(Math.PI*ee)*30,z()}),y=A,z(),n.status("Ai ajuns la cap\u0103t. Po\u021Bi \xEEnchide aplica\u021Bia <b>f\u0103r\u0103 s\u0103 sim\u021Bi c\u0103 pierzi ceva</b>.");return}S=!0;let N=++M;n.status("<b>Doomscrolling:</b> clipurile vin unul dup\u0103 altul \u0219i nu se termin\u0103. Apas\u0103 din nou <b>Scroll</b> ca s\u0103 te opre\u0219ti."),(async()=>{for(;S&&N===M&&n.here;){if(_!==1/0&&y>=O()-1){b(),n.status("Feedul s-a oprit singur: <b>\u201EAi v\u0103zut tot.\u201D</b> Un semnal clar c\u0103 po\u021Bi pleca.");return}j=!1,E=0;let A=y,ee=Math.min(O(),(Math.round(y/h)+1)*h);await ht(.42,q=>{N===M&&(y=A+(ee-A)*q,z())},ot.outCubic),await it(1.25)}})()}},{label:"Pune un final",run:async()=>{if(_!==1/0){_=1/0,P.remove(),z(),n.status("Finalul a disp\u0103rut: feedul e din nou <b>f\u0103r\u0103 cap\u0103t</b>.");return}_=Math.max(3,Math.floor(y/h)+4),[...a.children].forEach(N=>{N!==P&&parseFloat(N.style.top)>=_*h&&N.remove()}),x=Math.min(x,_),z(),n.status(`Final pus dup\u0103 clipul <b>${_}</b>. Acum apas\u0103 din nou <b>Scroll</b>.`)}},{label:"Trimite o notificare",run:async()=>{R++,r.textContent=R,r.classList.remove("zero"),o.classList.remove("up");let N=t.rotation.z;await ht(.5,A=>{t.rotation.z=N+Math.sin(A*Math.PI*8)*.025*(1-A)},ot.linear),t.rotation.z=N,n.status(`Bulina ro\u0219ie: <b>${R}</b>. Nu \u0219tii ce e, dar vrei s\u0103 afli. Exact asta urm\u0103re\u0219te aplica\u021Bia.`),await it(1.6),o.classList.add("up")}}],n.reset=()=>{b(),y=0,E=0,j=!1,_=1/0,R=0,x=0,w=0,ft(s,".fd-tab i").forEach((N,A)=>N.classList.toggle("on",A===0)),a.innerHTML="",P.remove(),r.classList.add("zero"),o.classList.add("up"),z(),n.status("")},n}function kp(){let n=Gt({...Nu("ab"),theme:"tehno",podium:!1,lift:1,view:{pos:[0,8.2,29],target:[0,8,0]}}),e=Ep(n,{base:[31,.6,11.5,2,-.23,.6],plinths:[[6.6,.93,4,-1.4,.2],[6.6,.93,4,6.4,.2]],pillar:[4.6,3.2,2,-10.6,.4],frame:{x0:-7.4,x1:15.6,z:-4.5,h:19,cables:[[-6,1,4.5],[2.5,9.5,6.5],[10,15,3.5]]},wall:{w:120,h:40,x:2,z:-9},laser:{x0:-5.5,x1:10.5,h:14}}),t=(f,v,g,u)=>{let y=pn({w:250,h:520});return y.position.set(f,7.2,.2),y.rotation.y=v,y.userData.app.innerHTML=`<div class="ab">
      <div class="ab-img"><div class="ab-fam"><i></i><i></i><i></i></div></div>
      <div class="ab-t">Fii parte din schimbare</div><div class="ab-s">Prime\u0219ti nout\u0103\u021Bile campaniei pe e-mail.</div>
      <div class="ab-in" data-tap="type" data-nofx="1">adresa@email.ro</div>
      <div class="btn-ios ${u}" data-tap="sign">${g}</div>
      <div class="ab-n"><span class="v">0</span> vizitatori \xB7 <span class="c">0</span> clickuri</div></div>`,n.group.add(y),y},i=t(-1.4,.1,"\xCEnscrie-te","ab-a"),s=t(6.4,-.1,"Afl\u0103 mai multe","ab-b"),a=n.lbl("A","lbl tag");a.position.set(-1.4,14,.2);let r=n.lbl("B","lbl tag");r.position.set(6.4,14,.2),n.group.add(a,r);let o=fn(`<div class="w-k">Rezultate</div>
    <div class="ab-r"><span>A</span><div class="ab-bar"><i class="ba"></i></div><b class="pa">\u2013</b></div>
    <div class="ab-r"><span>B</span><div class="ab-bar"><i class="bb"></i></div><b class="pb">\u2013</b></div>
    <div class="ab-win hidden fade">B c\xE2\u0219tig\u0103: +40%</div>`,240,150);o.position.set(-10.6,4.4,1.6),n.group.add(o);let c=o.userData.node,l=f=>({v:le(f.userData.app,".v"),c:le(f.userData.app,".c"),btn:le(f.userData.app,".btn-ios"),app:f.userData.app}),h=l(i),d=l(s),p=!1,m=new WeakMap;return n.onTap=(f,v)=>{let g=v.closest(".ab"),u=g.contains(h.btn)?h:d,y=u===h?"A":"B";if(f==="type"){if(m.get(v))return;m.set(v,!0);let _="ana.pop@email.ro";v.classList.add("typing"),v.textContent="";let x=0,R=setInterval(()=>{v.textContent=_.slice(0,++x),x>=_.length&&(clearInterval(R),m.set(v,!1))},55)}else if(f==="sign"){if(u.btn.classList.contains("done"))return;u.v.textContent=+u.v.textContent+1,u.c.textContent=+u.c.textContent+1;let _=u.btn.textContent;u.btn.classList.add("done"),u.btn.textContent="Mul\u021Bumim!",setTimeout(()=>{u.btn.classList.remove("done"),u.btn.textContent=_},1400),n.status(`Ai ap\u0103sat pe varianta <b>${y}</b>: +1 vizitator, +1 click. Un singur om nu dovede\u0219te nimic; abia sute de oameni arat\u0103 care variant\u0103 merge mai bine.`)}},n.actions=[{label:"Trimite 1.000 de vizitatori",run:async()=>{let f=0,v=0;await ht(3.2,g=>{let u=Math.round(500*g);h.v.textContent=u,d.v.textContent=u;let y=Math.round(15*g),_=Math.round(21*g);if(h.c.textContent=y,d.c.textContent=_,y>f){f=y;let x=Mn(h.app,h.btn);Ii(h.app,x.x+(Math.random()-.5)*120,x.y,"#8e8e93")}if(_>v){v=_;let x=Mn(d.app,d.btn);Ii(d.app,x.x+(Math.random()-.5)*120,x.y)}le(c,".ba").style.width=`${3/5*100*g}%`,le(c,".bb").style.width=`${4.2/5*100*g}%`,le(c,".pa").textContent=`${Op(3*g)}%`,le(c,".pb").textContent=`${Op(4.2*g)}%`},ot.inOutCubic),p=!0,n.status("C\xE2te 500 de oameni pentru fiecare variant\u0103. La A dau click <b>3,0%</b>, la B <b>4,2%</b>.")}},{label:"Alege c\xE2\u0219tig\u0103torul",run:async()=>{if(!p){n.status("Trimite \xEEnt\xE2i vizitatorii (1).");return}i.userData.node.classList.add("loser"),s.userData.node.classList.add("winner"),le(c,".ab-win").classList.remove("hidden"),await ht(.5,f=>{s.position.z=.2+1.2*f,i.position.z=.2-.8*f},ot.outCubic),n.status("B c\xE2\u0219tig\u0103: 4,2% fa\u021B\u0103 de 3,0% \xEEnseamn\u0103 <b>+40% clickuri</b>. De m\xE2ine, toat\u0103 lumea vede B.")}}],n.update=f=>e.update(f,n.here),n.enter=()=>e.enter(),n.reset=()=>{p=!1,[h,d].forEach(f=>{f.v.textContent=0,f.c.textContent=0;let v=le(f.app,".ab-in");v.textContent="adresa@email.ro",v.classList.remove("typing")}),le(c,".ba").style.width="0",le(c,".bb").style.width="0",le(c,".pa").textContent="\u2013",le(c,".pb").textContent="\u2013",le(c,".ab-win").classList.add("hidden"),i.userData.node.classList.remove("loser"),s.userData.node.classList.remove("winner"),i.position.z=.2,s.position.z=.2,n.status("")},n}var zu=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);function Ou(n,e){let t=a=>.2126*zu((a>>16&255)/255)+.7152*zu((a>>8&255)/255)+.0722*zu((a&255)/255),i=t(n),s=t(e);return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)}var Bp=n=>({...Li[n]}),Fu=(n,e=1)=>n.toFixed(e).replace(".",",");function Gp(){let n=Gt({...Bp("touch"),theme:"space",podium:!1,lift:.3,view:{pos:[1,7.8,29.5],target:[1,6.8,0]}}),e=Sp(n,{platform:{r:17,x:2,z:.5,sz:.55,top:1},arch:{r:13.6,x:2,z:-3.4},porthole:{r:2.4,pos:[18,13,-7]},egg:{r:1.5,pos:[13.8,1,5],ry:-.5},lamps:{n:9,step:.11}}),t=os(21.5,11.4,.9,1.2,2763825);t.position.set(2,6.4,-.4),n.group.add(t);let i=sa({w:760,h:300,floor:.1,menubar:!1});i.children.slice(1).forEach(E=>i.remove(E)),i.position.set(2,8.4,.25),n.group.add(i);let s=[],a=(E,w)=>{let S=new Ie,M=new Q(new nt(.95,1,.5,40),rn(3816514));M.rotation.x=Math.PI/2;let b=new Q(new nt(.82,.82,.3,40),rn(10330795));b.rotation.x=Math.PI/2,b.position.z=.38;let P=new Q(new Oe(.12,.5,.06),rn(Ut.accent));P.position.set(0,.45,.56);let U=new Ie;U.add(b,P),S.add(M,U),[M,b].forEach(k=>{k.castShadow=!0}),S.position.set(E,2.15,.45);let z=n.lbl(w,"lbl cp-lbl");z.position.set(0,1.4,.4),S.add(z);let D=pi(hi("","knob-hit"),84,84);return D.element.firstChild.dataset.tap="knob",D.element.firstChild.dataset.k=s.length,D.position.z=.75,S.add(D),n.group.add(S),s.push(U),U};a(-3.4,"temperatur\u0103");let r=a(2,"ventila\u021Bie");a(7.4,"volum"),[[-6.7,"avarii"],[10.7,"dezaburire"]].forEach(([E,w])=>{let S=new Q(new Oe(1.7,.9,.4),rn(3816514));S.position.set(E,2.3,.45),S.castShadow=!0;let M=n.lbl(w,"lbl cp-lbl");M.position.set(0,.85,.3),S.add(M);let b=pi(hi("","knob-hit sq"),76,44);b.element.firstChild.dataset.tap="hw",b.element.firstChild.dataset.t=w,b.position.z=.25,S.add(b),n.group.add(S)});let o=i.userData.scr;i.userData.desk.innerHTML=`<div class="cp">
    <div class="cp-side" data-tap="cphome"><b>9:41</b><i></i><i></i><i></i></div>
    <div class="cp-main">
      <div class="cp-home fade">${[["H\u0103r\u021Bi","#2f7de1"],["Muzic\u0103","#e84a27"],["Telefon","#2e9e4f"],["Clim\u0103","#3e566e"]].map(([E,w])=>`<div class="cp-tile" data-t="${E}" data-tap="tile"><i style="background:${w}"></i>${E}</div>`).join("")}</div>
      <div class="cp-clima fade hidden"><div class="cp-tabs"><span data-tap="cptab">Temperatur\u0103</span><span class="vent" data-tap="cptab">Ventila\u021Bie</span><span data-tap="cptab">Scaune</span></div>
        <div class="cp-fan"><span class="minus" data-tap="minus">\u2212</span><div class="cp-lv">${[1,2,3,4,5,6].map(E=>`<i class="${E<=2?"on":""}"></i>`).join("")}</div><span class="plus" data-tap="plus">+</span></div><div class="cp-cap">Ventila\u021Bie: <b class="lvl">2</b></div></div>
    </div></div>`;let c=ls(o),l=le(o,".cp-home"),h=le(o,".cp-clima"),d=2,p=E=>{d=E,ft(o,".cp-lv i").forEach((w,S)=>w.classList.toggle("on",S<E)),le(o,".lvl").textContent=E},m=fn('<div class="w-k">Ochii pe ecran, la 50 km/h</div><div class="w-big"><span class="m-v">0</span><small>m</small></div><div class="road"><i></i></div><div class="m-s">0,0 s f\u0103r\u0103 s\u0103 te ui\u021Bi la drum</div>',240,150);m.position.set(-12.6,8.9,1.6);let f=fn(`<div class="w-k">Euro NCAP 2026: butoane fizice</div>${["Semnalizare","Avarii","Claxon","\u0218terg\u0103toare","Apel SOS"].map(E=>`<div class="rl"><i></i>${E}</div>`).join("")}`,240,200);f.position.set(-12.6,3.4,1.6),n.group.add(m,f);let v=le(m.userData.node,".m-v"),g=le(m.userData.node,".m-s"),u=le(m.userData.node,".road i"),y={s:0,m:0},_=(E,w)=>{v.textContent=Math.round(w),g.textContent=`${Fu(E)} s f\u0103r\u0103 s\u0103 te ui\u021Bi la drum`,u.style.width=`${Math.min(100,w/45*100)}%`},x=(E,w)=>(y.s=E,y.m=w,ht(E<1?.6:1.4,S=>_(E*S,w*S),ot.outCubic)),R=(E,w)=>{let S=y.s,M=y.m;y.s+=E,y.m+=w,ht(.4,b=>_(S+E*b,M+w*b),ot.outCubic)};return n.actions=[{label:"Ventila\u021Bie pe ecran",run:async()=>{l.classList.remove("hidden"),h.classList.add("hidden"),await it(.2);let E=x(3,42);await c.tap(le(o,'.cp-tile[data-t="Clim\u0103"]')),l.classList.add("hidden"),h.classList.remove("hidden"),await it(.35),await c.tap(le(o,".vent")),await it(.25),await c.tap(le(o,".plus")),p(Math.min(6,d+1)),await E,c.hide(),n.status("3 atingeri prin meniuri: cam 3 secunde cu ochii pe ecran. La 50 km/h, ma\u0219ina parcurge <b>42 de metri</b>.")}},{label:"Cu butonul fizic",run:async()=>{c.hide();let E=x(.5,7),w=r.rotation.z;await ht(.5,S=>{r.rotation.z=w-.6*S},ot.outCubic),p(Math.min(6,d+1)),await E,n.status("Rote\u0219ti butonul f\u0103r\u0103 s\u0103 te ui\u021Bi: cam 0,5 secunde, adic\u0103 <b>7 metri</b>. Ochii r\u0103m\xE2n pe drum.")}},{label:"Ce cer regulile",run:async()=>{for(let E of ft(f.userData.node,".rl"))E.classList.add("on"),await it(.18);n.status("<b>Euro NCAP 2026:</b> semnalizarea, avariile, claxonul, \u0219terg\u0103toarele \u0219i apelul SOS trebuie s\u0103 aib\u0103 butoane fizice, altfel ma\u0219ina nu prime\u0219te 5 stele.")}}],n.onTap=(E,w)=>{if(!n.busy)if(E==="tile"){if(R(1,14),w.dataset.t==="Clim\u0103"){l.classList.add("hidden"),h.classList.remove("hidden"),n.status(`Ai deschis Clima. Ai stat cu ochii pe ecran <b>${Fu(y.s)} s</b>, iar ma\u0219ina a mers <b>${y.m} m</b>.`);return}n.status(`${w.dataset.t}: \xEEnc\u0103 o atingere cu ochii pe ecran. Total: <b>${y.m} m</b> f\u0103r\u0103 s\u0103 te ui\u021Bi la drum.`)}else if(E==="cptab")R(1,14),ft(o,".cp-tabs span").forEach(S=>S.classList.toggle("vent",S===w)),n.status(`Alt tab, \xEEnc\u0103 o c\u0103utare cu privirea. Total: <b>${y.m} m</b>.`);else if(E==="minus"||E==="plus")R(1,14),p(Math.max(0,Math.min(6,d+(E==="plus"?1:-1)))),n.status(`Ventila\u021Bie ${d}. Fiecare atingere pe ecran \xEEnseamn\u0103 cam 1 s cu ochii pe el. Total: <b>${y.m} m</b>.`);else if(E==="cphome")R(1,14),l.classList.remove("hidden"),h.classList.add("hidden"),n.status("\xCEnapoi la ecranul principal: \xEEnc\u0103 o privire \xEEn jos.");else if(E==="knob"){let S=+w.dataset.k,M=s[S],b=M.rotation.z;ht(.4,P=>{M.rotation.z=b-.6*P},ot.outCubic),R(.5,7),S===1&&p(Math.min(6,d+1)),n.status(`${["Temperatura","Ventila\u021Bia","Volumul"][S]} schimbat\u0103 din buton, f\u0103r\u0103 s\u0103 te ui\u021Bi: <b>~0,5 s</b>. Total: <b>${y.m} m</b>.`)}else E==="hw"&&(R(.3,4),n.status(`<b>${w.dataset.t[0].toUpperCase()}${w.dataset.t.slice(1)}</b>: buton fizic, \xEEl g\u0103se\u0219ti cu degetul, nu cu ochii.`))},n.update=E=>e.update(E,n.here),n.enter=()=>e.enter(),n.reset=()=>{y.s=0,y.m=0,ft(o,".cp-tabs span").forEach((E,w)=>E.classList.toggle("vent",w===1)),l.classList.remove("hidden"),h.classList.add("hidden"),c.hide(),p(2),r.rotation.z=0,v.textContent="0",g.textContent="0,0 s f\u0103r\u0103 s\u0103 te ui\u021Bi la drum",u.style.width="0",ft(f.userData.node,".rl").forEach(E=>E.classList.remove("on")),n.status("")},n}function Vp(){let n=Gt({...Bp("access"),theme:"lut",podium:!1,lift:1,view:{pos:[.6,8.2,29],target:[.6,8,0]}}),e=wp(n,{base:[32,.5,13,2,-.28,.8],pedestal:[3.6,1.03,6.4,.4],pots:[{k:"vase",s:1.2,x:-13,z:2.5,c:14263131},{k:"bowl",s:.8,x:-9.6,z:4.4,c:13136207},{k:"bottle",s:1.1,x:13.5,z:1.5,c:10134922},{k:"jar",s:1,x:16.2,z:4,c:15853270,spin:!0},{k:"bowl",s:.55,x:.5,z:4.6,c:10134922}],pebbles:[[-4,4.8,.7,11887946],[-2.8,5.3,.45,15126441],[10.5,5.2,.55,14263131]],arches:[{x:-2.5,z:-4.5,w:9,h:15,t:1.4,c:14256999},{x:13.5,z:-5.5,w:7,h:11,t:1.2,c:14861474}],sun:{r:2.5,pos:[-2.5,10.5,-7.5]},wall:{w:120,h:40,x:2,z:-8}}),t=pn({w:270,h:560});t.position.set(6.4,7.4,.4),t.rotation.y=-.08,n.group.add(t);let i=t.userData.app,s=[["Iul",60,0],["Aug",82,1],["Sep",48,0],["Oct",95,1],["Nov",70,0],["Dec",88,1]];i.innerHTML=`<div class="ac">
    <div class="nav-l">Buget</div>
    <div class="ac-card"><div class="ac-k">Cheltuieli pe lun\u0103</div>
      <div class="ac-ch">${s.map(([m,f,v])=>`<div class="ac-b"><i class="${v?"over":"ok"}" style="height:${f}%"><em>${v?"!":""}</em></i><span>${m}</span></div>`).join("")}</div>
      <div class="ac-leg"><span><i class="ok"></i>\xEEn buget</span><span><i class="over"></i>dep\u0103\u0219it</span></div></div>
    <div class="ac-card"><div class="ac-k">Cheltuial\u0103 nou\u0103</div><div class="ac-f">Cafea \xB7 14 lei</div><p class="pale">Bonul se p\u0103streaz\u0103 30 de zile.</p>
      <div class="ac-btns"><div class="btn-ios ac-save" data-tap="save"><b class="ic">\u2713</b>Salveaz\u0103</div><div class="btn-ios ac-del" data-tap="del"><b class="ic">\xD7</b>\u0218terge</div></div></div>
    <div class="ac-toast hidden fade"></div>
  </div>`;let a=t.userData.scr,r=fn(`<div class="w-k">Contrast text</div><div class="w-big cr">2,3<small>: 1</small></div><div class="cr-s bad">sub minimul de 4,5 : 1</div><div class="w-k sim">Vedere: normal\u0103</div>
    <div class="ac-sw"><span>Simulare daltonism</span><div class="sw" data-tap="sim"><i></i></div></div>
    <div class="ac-sw"><span>Varianta corect\u0103</span><div class="sw" data-tap="fix"><i></i></div></div>`,240,250);r.position.set(-9.6,6,1.6),n.group.add(r);let o=r.userData.node,c=!1,l=!1,h=()=>{a.style.filter=c?"url(#deutan)":"",i.firstElementChild.classList.toggle("fixed",l);let m=l?Ou(3815999,16777215):Ou(12895433,16777215);le(o,".cr").innerHTML=`${Fu(m)}<small>: 1</small>`;let f=le(o,".cr-s");f.textContent=m>=4.5?"peste minimul de 4,5 : 1":"sub minimul de 4,5 : 1",f.className=`cr-s ${m>=4.5?"good":"bad"}`,le(o,".sim").textContent=c?"Simulare: deuteranopie":"Vedere: normal\u0103",le(o,'[data-tap="sim"]').classList.toggle("on",c),le(o,'[data-tap="fix"]').classList.toggle("on",l)},d=le(i,".ac-toast"),p=0;return n.onTap=m=>{if(m==="sim")n.actions[0]._trigger?.();else if(m==="fix")n.actions[1]._trigger?.();else if(m==="save"||m==="del"){let f=m==="save";d.textContent=f?"Cheltuial\u0103 salvat\u0103":"Cheltuial\u0103 \u0219tears\u0103",d.classList.remove("hidden"),clearTimeout(p),p=setTimeout(()=>d.classList.add("hidden"),1400),n.status(c&&!l?`Ai ap\u0103sat \u201E${f?"Salveaz\u0103":"\u0218terge"}\u201D. Pentru un daltonist, cele dou\u0103 butoane au <b>aceea\u0219i culoare</b>: e u\u0219or s\u0103-l ape\u0219i pe cel gre\u0219it.`:`Ai ap\u0103sat \u201E${f?"Salveaz\u0103":"\u0218terge"}\u201D.${l?" Iconul \u0219i textul spun clar ce face fiecare buton.":""}`)}},h(),n.actions=[{label:"Vezi ca un daltonist",run:async()=>{c=!c,h(),await it(.5),n.status(c?l?"Simulare deuteranopie: tot se \xEEn\u021Belege, datorit\u0103 iconurilor, textului \u0219i culorilor alese bine.":"Simulare deuteranopie: \u201ESalveaz\u0103\u201D \u0219i \u201E\u0218terge\u201D au devenit <b>aproape aceea\u0219i culoare</b>. La fel \u0219i graficul.":"Culorile normale.")}},{label:"Repar\u0103",run:async()=>{l=!l,h(),await it(.5),n.status(l?"<b>Icon + text</b> pe butoane, <b>albastru / portocaliu</b> \xEEn grafic, text cu contrast peste 4,5 : 1. \xCEncearc\u0103 din nou simularea.":"Varianta ini\u021Bial\u0103, doar cu culori.")}}],n.update=m=>e.update(m,n.here),n.enter=()=>e.enter(),n.reset=()=>{c=!1,l=!1,h(),n.status("")},n}var fb='<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M4 16h58l6-6h22v6h26v7H96l-4 4H72l-6 12H52l4-12H30l-4 5H12l2-5H4z" /></svg>',mb=["N","NE","E","SE","S","SV","V","NV"];function Wp(){let n=document.createElement("div");n.id="gamehud";let e=Array.from({length:3},()=>mb.map(d=>`<span class="${d.length===1?"big":""}">${d}</span><i></i>`).join("")).join("");n.innerHTML=`
    <i class="gh-c tl"></i><i class="gh-c tr"></i><i class="gh-c bl"></i><i class="gh-c br"></i>
    <div class="gh-top">
      <div class="gh-compass"><div class="gh-strip">${e}</div><b class="gh-mark"></b></div>
      <div class="gh-obj"><i></i>MISIUNE: g\u0103se\u0219te ie\u0219irea <em>24 m</em></div>
    </div>
    <div class="gh-map"><canvas width="240" height="240"></canvas><span>N</span></div>
    <div class="gh-cross"><i class="u"></i><i class="d"></i><i class="l"></i><i class="r"></i><b></b></div>
    <div class="gh-hp"><span class="gh-k">VIA\u021A\u0102</span><div class="gh-bar">${"<i></i>".repeat(5)}</div><b class="gh-v">100</b></div>
    <div class="gh-ammo">${fb}<b class="gh-mag">24</b><span>/ 90</span></div>
    <div class="gh-dmg"></div>
    <div class="gh-float"></div>`,document.body.appendChild(n);let t=d=>n.querySelector(d),i=[...n.querySelectorAll(".gh-bar i")],s=t(".gh-map canvas"),a=s.getContext("2d"),r=t(".gh-strip"),o=t(".gh-cross"),c=0,l=!1,h=()=>{a.clearRect(0,0,240,240),a.save(),a.fillStyle="#c9dff2",a.fillRect(0,0,240,240),a.strokeStyle="rgba(255, 255, 255, 0.6)",a.lineWidth=1;for(let v=0;v<240;v+=20)a.beginPath(),a.moveTo(v,0),a.lineTo(v,240),a.moveTo(0,v),a.lineTo(240,v),a.stroke();let m=c*1.6,f=a.createConicGradient?a.createConicGradient(m,120,120):null;f&&(f.addColorStop(0,"rgba(255,255,255,0.45)"),f.addColorStop(.12,"rgba(255,255,255,0)"),f.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=f,a.fillRect(0,0,240,240)),a.lineWidth=3,a.strokeStyle="rgba(60, 75, 105, 0.6)";for(let[v,g,u,y,_]of[[24,96,34,14,"#ff8a3d"],[14,60,18,18,"#2ec4b6"],[150,170,30,12,"#8b5cf6"],[196,120,18,30,"#e0a96d"]])a.fillStyle=_,a.fillRect(v,g,u,y);a.strokeRect(20,30,200,190),a.fillStyle="#22c55e",a.fillRect(160,44,44,12),a.setLineDash([6,8]),a.lineWidth=3,a.strokeStyle="#e11d48",a.beginPath(),a.moveTo(120,140),a.quadraticCurveTo(170,130,182,62),a.stroke(),a.setLineDash([]),a.save(),a.translate(120,144),a.fillStyle="#ffd23f",a.lineWidth=3,a.strokeStyle="#141a2e",a.beginPath(),a.moveTo(0,-16),a.lineTo(11,12),a.lineTo(0,6),a.lineTo(-11,12),a.closePath(),a.fill(),a.stroke(),a.restore(),a.restore()};return{el:n,show(d){l=d,n.classList.toggle("on",d)},setHp(d){let p=Math.round(d/20);i.forEach((m,f)=>{m.className=f<p?p<=2?"low":"ok":""}),t(".gh-v").textContent=d,n.classList.toggle("low",p<=2)},damage(d){let p=t(".gh-float");p.textContent=`-${d}`;for(let m of["hit","float-in"])n.classList.remove(m),n.offsetWidth,n.classList.add(m)},update(d){if(!l)return;c+=d;let p=Math.sin(c*.35)*40+Math.sin(c*.9)*8;r.style.transform=`translateX(${-500-p}px)`,o.style.setProperty("--gap",`${10+Math.sin(c*2.2)*2.5}px`),h()}}}function Hu(){let n=Gt({id:"diegetic",short:"UI \xEEn jocuri",theme:"arena",podium:!1,view:{pos:[.5,6.4,21],target:[.5,3.9,0]},panel:{kicker:"10 \xB7 UI diegetic",title:"Interfa\u021Ba \xEEn jocuri",line:"Via\u021Ba poate fi o bar\u0103 \xEEn col\u021Bul ecranului (HUD) sau poate fi ar\u0103tat\u0103 direct \xEEn lumea jocului (UI diegetic).",hook:"A\u021Bi jucat jocuri f\u0103r\u0103 bar\u0103 de via\u021B\u0103 pe ecran?",lead:"<b>UI diegetic:</b> interfa\u021Ba exist\u0103 \xEEn lumea jocului, personajul o \u201Evede\u201D \u0219i el. <b>Non-diegetic (HUD):</b> informa\u021Bia st\u0103 peste imagine, doar pentru tine.",bullets:["<b>CS2 \u0219i Valorant:</b> via\u021Ba, muni\u021Bia \u0219i banii stau \xEEn col\u021Burile ecranului. E HUD clasic: \xEEl cite\u0219ti dintr-o privire, important c\xE2nd joci competitiv.","<b>Bomba din CS \u0219i spike-ul din Valorant:</b> nu au cronometru mare pe ecran. Bip\u0103ie tot mai des \u0219i clipesc mai repede c\xE2nd se apropie explozia: asta e UI diegetic, \xEEl auzi \u0219i \xEEl vezi \xEEn joc.","<b>Fortnite:</b> via\u021Ba \u0219i scutul sunt bare jos, pe ecran (HUD), dar furtuna e un zid mov pe care \xEEl vezi chiar \xEEn lume.","<b>Alegerea:</b> diegetic = imersiune; HUD = informa\u021Bie rapid\u0103, bun pentru jocurile competitive."],code:`// UI \xEEn lume, cu Three.js (exact ca \xEEn prezentarea asta):
// eticheta HTML e lipit\u0103 de un obiect 3D \u0219i se mi\u0219c\u0103 cu el
import { CSS2DObject }
  from 'three/addons/renderers/CSS2DRenderer.js';

const div = document.createElement('div');
div.className = 'viata';
div.textContent = 'HP 100';

const eticheta = new CSS2DObject(div);
eticheta.position.set(0, 2.2, 0.5); // pe spatele eroului
personaj.add(eticheta);`,lang:"js",codeTitle:"viata.js"}}),e=Ap(n,{slab:[26,.53,13,.5,-.265,0],wall:{w:120,h:4.2,x:.5,z:-7.6},covers:[[3.2,1.5,1,-8.8,-1.2,16747069,.25],[1.4,2.4,1.4,-10.9,-3.6,3065014],[2.6,1.2,1,3.2,3.6,9133302,-.2],[1.3,1.3,1.3,9.6,3.6,16763196,.4]],built:[11.6,-4.4,2,3,2.5,-.35],ramp:[-6.4,-3.6,2.6,2.4,4,-.5],targets:[[-4.2,-6.4,2.6],[-7.8,-6.6,3.5],[3.4,-7,4.2]]}),t=Wp();t.setHp(100);let i=!1,s=(fe,ge=.45,Ae=.5)=>new st({color:fe,roughness:ge,metalness:Ae,transparent:!0}),a=(fe,ge,Ae,Ge,ie)=>{let N=new Q(fe,ge);return N.position.set(Ae,Ge,ie),N.castShadow=!0,N},r=s(4156918,.6,.05),o=s(2501437,.75,.05),c=s(2831184,.6,.05),l=new Ie,h=a(new nt(1.05,.72,2.3,24),r,0,3.05,0),d=a(new nt(.78,.78,.35,24),o,0,1.85,0),p=a(new nt(.78,.62,.6,24),r,0,1.45,0),m=a(new Ft(.62,20,14),r,-1.1,3.95,0);m.scale.set(1,.75,1);let f=a(new Ft(.62,20,14),r,1.1,3.95,0);f.scale.set(1,.75,1);let v=new nt(.34,.28,1.4,16),g=a(v,r,-.42,.7,0),u=a(v,r,.42,.7,0),y=new Oe(.62,.32,.9),_=a(y,o,-.42,.16,-.12),x=a(y,o,.42,.16,-.12),R=a(new nt(.28,.24,1.7,14),r,-1.32,2.95,0);R.rotation.z=-.12;let E=a(new nt(.28,.24,1.7,14),r,1.25,3.3,-.6);E.rotation.x=1.15;let w=a(new nt(.42,.5,.35,18),o,0,4.35,0),S=a(new Ft(.72,28,20),c,0,4.95,0);S.scale.set(1,1.1,1);let M=new Q(new bn(.76,.07,8,40,Math.PI),s(16731482,.5,.1));M.position.set(0,4.95,0);let b=fe=>.72+(fe-1.9)/2.3*.33,P=a(new en(1.25,1.9,.55,3,.12),s(16747069,.65,.05),0,3.2,b(3.2)+.22);P.rotation.x=.142;let U=Array.from({length:6},(fe,ge)=>{let Ae=new Q(new Oe(.78,.18,.08),new st({color:2240568,emissive:0,roughness:.4})),Ge=3.95-ge*.28;return Ae.position.set(0,Ge,b(Ge)+.52),Ae.rotation.x=.142,Ae}),z=a(new nt(.24,.24,1.3,14),s(3065014,.7,.05),0,4.28,b(4.2)+.25);z.rotation.z=Math.PI/2,l.add(h,d,p,m,f,g,u,_,x,R,E,w,S,M,P,z,...U),l.position.set(-1.5,0,.5),l.rotation.y=.32,n.group.add(l);let D=[r,c],k=new Ie;k.add(a(new Oe(.42,.5,2.6),s(2042167,.4,.6),0,0,0)),k.add(a(new Oe(.3,.7,.4),s(2042167,.4,.6),0,-.5,.5)),k.add(a(new nt(.1,.1,.9,10),s(4937059,.3,.8),0,.05,-1.7).rotateX(Math.PI/2)),k.position.set(-1.5+1.35,2.85,.5-1.25),k.rotation.y=.32,n.group.add(k);let F=(()=>{let fe=document.createElement("canvas");fe.width=256,fe.height=128;let ge=fe.getContext("2d");ge.fillStyle="rgba(16, 20, 34, 0.85)",ge.fillRect(0,0,256,128),ge.fillStyle="#ffd23f",ge.fillRect(0,0,14,128),ge.fillStyle="#ffffff",ge.font='700 86px "JetBrains Mono", monospace',ge.textAlign="center",ge.textBaseline="middle",ge.fillText("24",128,70);let Ae=new Dt(fe);return Ae.colorSpace=gt,Ae})(),V=new Q(new Mt(.9,.45),new Qe({map:F,transparent:!0,toneMapped:!1,depthWrite:!1}));V.position.set(1.05,3.6,-.55),V.rotation.y=.2,n.group.add(V),Xn(V,0);let O=new Ie,j=s(3818070,.5,.3);O.add(a(new Oe(.6,5.4,.7),j,-1.9,2.7,0),a(new Oe(.6,5.4,.7),j,1.9,2.7,0),a(new Oe(4.4,.6,.7),j,0,5.4,0)),O.add(a(new Oe(3.2,5.1,.25),s(9425919,.4,.1),0,2.55,-.1)),O.add(a(new Oe(.08,4.8,.05),s(724498,.9,.2),0,2.55,.04));let ne=new Q(new Oe(3,.22,.2),new Qe({color:2278750,toneMapped:!1}));ne.position.set(0,6,.1),O.add(ne);let ue=n.lbl("IE\u0218IRE","lbl exit-sign");ue.position.set(0,6.55,.2),O.add(ue),O.position.set(6.8,0,-3.4),n.group.add(O);let ye=new Ie,Se=new Qe({color:16765503,transparent:!0,opacity:.95,toneMapped:!1,depthWrite:!1});for(let fe=0;fe<4;fe++){let ge=new Ie;for(let Ae of[-1,1]){let Ge=new Q(new Oe(.9,.04,.16),Se);Ge.position.set(Ae*.3,0,.3),Ge.rotation.y=Ae*Math.PI/4,ge.add(Ge)}ge.rotation.y=-.85,ge.position.set(1.4+fe*1.3,.04,1.4-fe*1.15),ye.add(ge)}Xn(ye,0),n.group.add(ye);let X=100,de="hud",Pe=(fe,ge)=>fe<6-ge?null:ge<=2?16726843:ge<=3?16761405:4906624,me=()=>{let fe=Math.round(X/16.666666666666668);U.forEach((ge,Ae)=>{let Ge=de==="world"?Pe(Ae,fe):null;ge.material.color.set(Ge??2240568),ge.material.emissive.set(Ge??0),ge.material.emissiveIntensity=Ge?1.6:0}),t.setHp(X)};return n.actions=[{label:"HUD clasic",run:async()=>{de="hud",await Promise.all([Ka(ye,0,.3),Ka(V,0,.3)]),me(),n.status("HUD: via\u021B\u0103, muni\u021Bie, busol\u0103 \u0219i hart\u0103 \xEEn col\u021Burile ecranului. Se cite\u0219te repede, dar nu \u201Eexist\u0103\u201D \xEEn lumea jocului.")}},{label:"UI \xEEn lume",run:async()=>{de="world",me(),await Promise.all([Ka(ye,1,.4),Ka(V,1,.3)]),n.status("Via\u021Ba e pe <b>costumul personajului</b>, muni\u021Bia pe arm\u0103, drumul pe podea. Ecranul r\u0103m\xE2ne curat; ca la bomba din CS, informa\u021Bia e \xEEn lumea jocului.")}},{label:"Ia damage",run:async()=>{X=X<=20?100:X-20,X!==100&&de==="hud"&&t.damage(20),await ht(.35,fe=>D.forEach(ge=>ge.emissive.setRGB(.6*(1-fe),.02*(1-fe),.02*(1-fe)))),me(),n.status(X===100?"Via\u021Ba ref\u0103cut\u0103.":`HP <b>${X}</b>. ${de==="world"?"Segmentele de pe spate se sting \u0219i se \xEEnro\u0219esc.":"Bara din col\u021B scade."}`)}}],n.enter=()=>{i=!0,e.enter()},n.update=fe=>{n.here||(i=!1),e.update(fe,n.here),t.show(n.here&&i&&de==="hud"),t.update(fe)},n.reset=()=>{de="hud",X=100,Xn(ye,0),Xn(V,0),me(),n.status("")},n}var gb=(n,e=1)=>n.toFixed(e).replace(".",","),Jo=n=>({...Li[n]}),vb=`<div class="pf"><div class="pf-top"><i></i><div><b>Ioana Popescu</b><span>Student\u0103 \xB7 Ia\u0219i</span></div></div>
  <div class="pf-img"></div><div class="pf-row"><span class="heart" data-tap="heart"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3.1 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 3 1.5-1.9 3.1-3 5.2-3 3.7 0 5.9 3.8 4.4 7.2C19.5 16.4 12 21 12 21z"/></svg></span><span class="lk">128</span><span class="sync"></span></div>
  <div class="pf-t">Prima zi de practic\u0103</div><div class="pf-l"></div><div class="pf-l s"></div></div>`,xb=`<div class="pf sk-v"><div class="pf-top"><i class="sk"></i><div><b class="sk" style="width:120px;height:13px"></b><span class="sk" style="width:80px;height:10px;margin-top:6px;display:block"></span></div></div>
  <div class="pf-img sk"></div><div class="sk" style="width:60%;height:12px;margin:14px 16px 0"></div><div class="sk" style="width:85%;height:10px;margin:10px 16px 0"></div><div class="sk" style="width:50%;height:10px;margin:8px 16px 0"></div></div>`;function $p(){let n=Gt({...Jo("speed"),theme:"neon",podium:!1,lift:1,view:{pos:[0,8.2,29],target:[0,8,0]}}),e=Xo(n,{base:[32,.3,13,2.5,-.38,.5],blocks:[[7.2,1.23,4.4,-1.4,.2,16727509,"#ff3dd5"],[7.2,1.23,4.4,6.4,.2,4057343,"#3de8ff"]],wall:{w:120,h:40,x:2.5,z:-7},frame:{w:19.5,h:15.5,pos:[2.5,8.6,-6.8]},chevrons:{n:3,pos:[15.2,13.5,-6.6]},trails:{n:22,x0:-30,x1:34,y0:.8,y1:11.5,z:-6.2}}),t=(d,p)=>{let m=pn({w:250,h:520});return m.position.set(d,7.2,.2),m.rotation.y=p,m.userData.app.innerHTML=`<div class="sp-v">${vb}</div><div class="sp-load fade hidden"></div>`,n.group.add(m),m},i=t(-1.4,.1),s=t(6.4,-.1),a=fn('<div class="w-k">Timp real de \xEEnc\u0103rcare</div><div class="w-big"><span class="tv">0,0</span><small>s</small></div><div class="fd-sub">la am\xE2ndou\u0103 telefoanele</div>',220,130);a.position.set(-10.4,4.4,1.6),n.group.add(a);let r=le(a.userData.node,".tv"),o=ls(i.userData.app),c=ls(s.userData.app),l=d=>le(d.userData.app,".sp-v"),h=d=>le(d.userData.app,".sp-load");return n.actions=[{label:"\xCEncarc\u0103 (2,5 s)",run:async()=>{[i,s].forEach(d=>{l(d).classList.add("hidden"),l(d).classList.add("fade")}),h(i).innerHTML='<div class="spin"></div>',h(s).innerHTML=xb,[i,s].forEach(d=>h(d).classList.remove("hidden")),await ht(2.5,d=>{r.textContent=(2.5*d).toFixed(1).replace(".",",")},ot.linear),[i,s].forEach(d=>{h(d).classList.add("hidden"),l(d).classList.remove("hidden")}),await it(.4),n.status("Ambele s-au \xEEnc\u0103rcat \xEEn exact 2,5 secunde. Cu <b>skeleton</b> vedeai deja forma paginii, a\u0219a c\u0103 a\u0219teptarea pare mai scurt\u0103.")}},{label:"Like instant",run:async()=>{[i,s].forEach(m=>{l(m).classList.remove("hidden"),h(m).classList.add("hidden"),le(m.userData.app,".heart").className="heart",le(m.userData.app,".lk").textContent="128",le(m.userData.app,".sync").textContent=""});let d=le(i.userData.app,".heart"),p=le(s.userData.app,".heart");await Promise.all([o.tap(d),c.tap(p)]),p.classList.add("on"),le(s.userData.app,".lk").textContent="129",d.classList.add("wait"),await ht(1.2,m=>{r.textContent=(1.2*m).toFixed(1).replace(".",",")},ot.linear),d.classList.remove("wait"),d.classList.add("on"),le(i.userData.app,".lk").textContent="129",le(s.userData.app,".sync").textContent="salvat",o.hide(),c.hide(),n.status("Dreapta: like-ul apare <b>instant</b> \u0219i serverul confirm\u0103 \xEEn fundal. St\xE2nga a\u0219teapt\u0103 serverul 1,2 s \u0219i pare c\u0103 nu merge.")}}],n.onTap=(d,p)=>{if(d!=="heart"||n.busy)return;let m=i.userData.app.contains(p),f=(m?i:s).userData.app,v=le(f,".lk"),g=le(f,".sync");if(p.classList.contains("wait"))return;let u=!p.classList.contains("on"),y=()=>{p.classList.toggle("on",u),v.textContent=u?"129":"128"};if(m){p.classList.add("wait");let _=performance.now(),x=setInterval(()=>{r.textContent=gb(Math.min(1.2,(performance.now()-_)/1e3))},50);setTimeout(()=>{clearInterval(x),r.textContent="1,2",p.classList.remove("wait"),y()},1200),n.status("St\xE2nga: ape\u0219i \u0219i <b>a\u0219tep\u021Bi serverul</b> 1,2 secunde. Pare c\u0103 n-ai nimerit butonul.")}else y(),g.textContent="se salveaz\u0103\u2026",g.style.color="#636366",setTimeout(()=>{g.textContent="salvat",g.style.color=""},1200),n.status("Dreapta: inima se schimb\u0103 <b>imediat</b>; serverul confirm\u0103 \xEEn fundal.")},n.update=d=>e.update(d,n.here),n.enter=()=>e.enter(),n.reset=()=>{[i,s].forEach(d=>{l(d).classList.remove("hidden"),h(d).classList.add("hidden"),le(d.userData.app,".heart").className="heart",le(d.userData.app,".lk").textContent="128",le(d.userData.app,".sync").textContent=""}),o.hide(),c.hide(),r.textContent="0,0",n.status("")},n}var ku=(n=12)=>`/* 2025 \xB7 \u201Esticl\u0103\u201D \xEEn CSS */
.buton-sticla {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(${n}px); /* estompeaz\u0103 fundalul */
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
}

/* 2013 \xB7 flat */
.buton-flat {
  background: #3e8ed0;
  border: none;
  box-shadow: none;
}

/* 2014 \xB7 Material: umbra arat\u0103 c\u0103 se poate ap\u0103sa */
.buton-material {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  text-transform: uppercase;
}`,yb=[["2007","e07",'<div class="nb">Mesaj nou</div><div class="f">C\u0103tre: Ana</div><div class="f big">Ajung \xEEn 10 minute.</div><div class="btn07" data-tap="send">Trimite</div>'],["2013","e13",'<div class="nb">Mesaj nou</div><div class="f">C\u0103tre: Ana</div><div class="f big">Ajung \xEEn 10 minute.</div><div class="btn13" data-tap="send">Trimite</div>'],["2014","e14",'<div class="nb">Mesaj nou</div><div class="f">C\u0103tre: Ana</div><div class="f big">Ajung \xEEn 10 minute.</div><div class="btn14" data-tap="send">Trimite</div><div class="fab" data-tap="fab">+</div>'],["2025","e25",'<div class="wall"></div><div class="nb">Mesaj nou</div><div class="f">C\u0103tre: Ana</div><div class="f big">Ajung \xEEn 10 minute.</div><div class="btn25" data-tap="send"><div class="lg-bg"></div><span>Trimite</span></div>']];function qp(){let n=Gt({...Jo("styles"),theme:"epoci",podium:!1,view:{pos:[.6,6.8,30],target:[.6,6.4,0]}});n.panel={...n.panel,code:ku()};let e=Rp(n,{slab:[30,.53,9,2.55,-.265,0],xs:[-6.6,-.5,5.6,11.7],z:-1.4,w:5.9,h:16.4});n.update=m=>e.update(m,n.here),n.enter=()=>e.enter();let t=yb.map(([m,f,v],g)=>{let u=pn({w:210,h:440,cls:`era ${f}`}),y=-6.6+g*6.1;u.position.set(y,5.9,.2),u.userData.app.innerHTML=`<div class="er">${v}<div class="sent hidden fade">Trimis</div></div>`;let _=n.lbl(m,"lbl tag");return _.position.set(y,11.9,.2),n.group.add(u,_),{p:u,t:_,x:y,i:g}}),i=t[3].p.userData.app,s=le(i,".wall"),a=le(i,".btn25"),r=le(i,".lg-bg"),o=()=>{r.style.width=`${s.offsetWidth}px`,r.style.height=`${s.offsetHeight}px`,r.style.left=`${-a.offsetLeft}px`,r.style.top=`${-a.offsetTop}px`},c=12,l=m=>{c=m,r.style.filter=`blur(${m}px)`};l(12);let h=["<b>2007:</b> butonul arat\u0103 ca un obiect real, lucios. N-ai cum s\u0103 nu-\u021Bi dai seama c\u0103 se apas\u0103.","<b>2013:</b> plat \u0219i curat. Problema: nu mai e clar ce e buton \u0219i ce e doar text colorat.","<b>2014:</b> Material readuce umbra, dar doar ca semn: \u201E\u0103sta st\u0103 deasupra, se poate ap\u0103sa\u201D.","<b>2025:</b> sticl\u0103 care las\u0103 s\u0103 se vad\u0103 fundalul. Arat\u0103 spectaculos; textul se cite\u0219te mai greu pe fundal colorat."],d=m=>Promise.all(t.map(f=>{let v=f.i===m,g=f.p.position.z,u=f.p.scale.x,y=v?1.4:.2,_=v?1.08:1,x=f.p.position.y,R=v?5.9-1.1:5.9;return f.p.userData.node.classList.toggle("dimmed",m>=0&&!v),ht(.5,E=>{let w=u+(_-u)*E;f.p.position.z=g+(y-g)*E,f.p.scale.setScalar(w),f.p.position.y=x+(R-x)*E,f.t.position.set(f.x,f.p.position.y+6*w,f.p.position.z)},ot.outCubic)}));n.actions=[...["2007","2013","2014","2025"].map((m,f)=>({label:m,run:async()=>{o(),await d(f),n.status(h[f])}})),{label:"Seteaz\u0103 blur",input:"12px",run:async m=>{let f=parseFloat(String(m).replace(",","."));if(!Number.isFinite(f)||f<0){n.status("Scrie un num\u0103r de pixeli, de exemplu <b>12px</b>.");return}let v=Math.min(60,f);n.setCode(ku(v)),o(),await d(3);let g=c;await ht(.5,u=>l(g+(v-g)*u)),n.status(v<4?`<b>blur(${v}px)</b>: aproape sticl\u0103 curat\u0103. Fundalul se vede clar \u0219i concureaz\u0103 cu textul.`:v>24?`<b>blur(${v}px)</b>: sticl\u0103 mat\u0103. Textul se cite\u0219te bine, dar efectul aproape dispare.`:`<b>blur(${v}px)</b>: compromisul obi\u0219nuit \xEEntre efect \u0219i lizibilitate.`)}}];let p=["<b>2007:</b> l-ai g\u0103sit din prima: butonul lucios arat\u0103 ca un buton adev\u0103rat.","<b>2013:</b> a mers, dar \u201ETrimite\u201D ar\u0103ta ca un simplu text albastru. Mul\u021Bi nu-\u0219i dau seama c\u0103 se apas\u0103.","<b>2014:</b> umbra \u0219i culoarea arat\u0103 c\u0103 se apas\u0103. Butonul rotund (+) e ac\u021Biunea principal\u0103 a ecranului.","<b>2025:</b> a mers. Pe fundal colorat, textul de pe sticl\u0103 se cite\u0219te mai greu: de aceea are umbr\u0103."];return n.onTap=(m,f)=>{if(n.busy)return;let v=t.find(u=>u.p.userData.app.contains(f));if(!v)return;if(m==="fab"){n.status("Butonul plutitor (+), din Material Design: ac\u021Biunea principal\u0103, mereu \xEEn acela\u0219i loc.");return}let g=le(v.p.userData.app,".sent");g.classList.remove("hidden"),setTimeout(()=>g.classList.add("hidden"),1600),o(),d(v.i),n.status(p[v.i])},n.firstEnter=o,n.reset=()=>{t.forEach(m=>{m.p.position.z=.2,m.p.position.y=5.9,m.p.scale.setScalar(1),m.t.position.set(m.x,11.9,.2),m.p.userData.node.classList.remove("dimmed")}),l(12),n.setCode(ku()),n.status("")},n}var Xp=["Fitts","Hick","Cookie-uri","Daltonism","Bomba din CS"];function Yp(){let n=Gt({...Jo("quiz"),theme:"comic",podium:!1,view:{pos:[.6,6.8,28],target:[.6,6.4,0]}}),e=Tp(n,{slab:[28,.53,9,2.5,-.265,0],wall:{w:120,h:40,x:.5,z:-3.2},panels:[[21,14.6,3,7,"burst","#ffd23f","#ffe682"],[5.6,6.2,-11.2,3.4,"dots","#4cc9f0","#2fa8d0"],[5.2,10,15.6,5.4,"dots","#ff7aa2","#f25c8a"]],burst:{word:"BRAVO!",w:5.2,pos:[-9.4,8.8,2]}}),t=!1;n.update=v=>{if(e.update(v,n.here),!n.here){t=!1;return}let g=document.querySelector("#demo .actions .act > button");!t&&g&&g.textContent.includes(Xp[0])&&(t=!0,d())};let i=ea.quiz.questions;n.panel={...n.panel,line:"5 \xEEntreb\u0103ri, fiecare cu 3 variante. R\u0103spunde\u021Bi voi, apoi v\u0103 ar\u0103t r\u0103spunsul corect.",hook:"Verific\u0103m ce a r\u0103mas",bullets:i.map(v=>`${v.q.replace(/<[^>]+>/g,"")} \u2192 <b>${"ABC"[v.ok]}) ${v.opts[v.ok].replace(/<[^>]+>/g,"")}</b>`),code:`<!-- Quiz-ul \u0103sta, ca pagin\u0103 web: r\u0103spunsul apare la click -->
<details>
  <summary>De ce ar\u0103tau la fel \u201ESalveaz\u0103\u201D \u0219i \u201E\u0218terge\u201D?</summary>
  <p>Singura diferen\u021B\u0103 era culoarea.</p>
</details>

<details>
  <summary>Dublezi op\u021Biunile. Ce face timpul?</summary>
  <p>Cre\u0219te logaritmic, nu se dubleaz\u0103 (Hick).</p>
</details>`};let s=qo({w:680,h:470});s.position.set(3,6.4,0),n.group.add(s);let a=s.userData.app;a.innerHTML=`<div class="qz"><div class="qz-top"><span class="qz-n">Quiz</span><span class="qz-dots">${i.map(()=>"<i></i>").join("")}</span></div>
    <div class="qz-q"></div><div class="qz-o"></div></div>`;let r=-1,o=!1,c=le(a,".qz-q"),l=le(a,".qz-o"),h=ft(a,".qz-dots i"),d=()=>{n.here&&document.querySelectorAll("#demo .actions .act > button").forEach((v,g)=>v.classList.toggle("primary",g===r))},p=v=>{r=v,o=!1,h.forEach((g,u)=>g.classList.toggle("on",u===v)),d(),le(a,".qz-n").textContent=`\xCEntrebarea ${v+1} din ${i.length}`,c.innerHTML=i[v].q,l.innerHTML=i[v].opts.map((g,u)=>`<div class="qz-a" data-tap="opt${u}"><b>${"ABC"[u]}</b><span>${g}</span></div>`).join("")},m=async v=>{let g=le(a,".qz");g.classList.add("swap"),await it(.22),p(v),g.classList.remove("swap")},f=(v=-1)=>{r<0||(o=!0,ft(l,".qz-a").forEach((g,u)=>{g.classList.toggle("right",u===i[r].ok),g.classList.toggle("wrong",u===v&&u!==i[r].ok),g.classList.toggle("mute",u!==i[r].ok&&u!==v)}),v<0?e.pop("IAT\u0102!","#4cc9f0","#ffd23f"):v===i[r].ok?e.pop("BRAVO!","#2a9d55","#ffd23f"):e.pop("OOPS!","#e63946","#ffd23f"),n.status(v<0||v===i[r].ok?`R\u0103spuns corect: <b>${"ABC"[i[r].ok]}</b>.`:`<span class="bad">Nu chiar.</span> R\u0103spuns corect: <b>${"ABC"[i[r].ok]}</b>.`))};return n.onTap=v=>{v.startsWith("opt")&&!o&&f(+v.slice(3))},n.actions=[...Xp.map((v,g)=>({label:`${g+1} \xB7 ${v}`,run:async()=>{await m(g),n.status("")}})),{label:"R\u0103spunsul",keepMark:!0,run:async()=>{if(r<0){n.status("Alege \xEEnt\xE2i o \xEEntrebare.");return}f()}}],n.reset=()=>{p(0),n.status("")},p(0),n}var _b="Prezentarea respect\u0103 regulile pe care le arat\u0103: \u021Binte de cel pu\u021Bin 44 px, contrast de cel pu\u021Bin 4,5 : 1 \u0219i niciun mesaj transmis doar prin culoare.";function Zp(){let n=ea.final,e=Gt({...Jo("final"),theme:"zen",podium:!1,lift:1,view:{pos:[1,7.4,32],target:[1,7,0]},panel:{kicker:"13 \xB7 Final",title:"Concluzie",lead:n.concluzie,html:`<h3 class="d-h">Regulile, aplicate aici</h3><div class="gm-card"><p>${_b}</p></div><h3 class="d-h">\xCEntreb\u0103ri probabile</h3>${n.qa.map(d=>`<div class="gm-card q" style="margin-top:10px"><p><b>${d.q}</b></p><p>${d.a}</p></div>`).join("")}`}}),t=Wo(e,{base:[25,.7,12,-1,-.18,.6],tray:[23,.4,10,-1,.37,.6],blocks:[[8.2,.25,3.4,6.6,.4],[8.4,.25,2.4,-3.2,2.6]],ferns:[[-6.4,-3.4,8,3.2],[1.6,-3.6,6,2.4],[-12,4.4,5,1.8]],pebbles:[[9.4,4.4,.8],[2.2,4.6,1.1],[-.8,-3.4,1.2]],sun:[18,32,22],pond:[3.6,4.2,-10.4,1.4],lantern:[-10.6,-3]});e.enter=()=>t.enter();let i={x:6.6,y:7.2,z:.4},s=270,a=560,r=pn({w:s,h:a});r.position.set(i.x,i.y,i.z),r.userData.app.innerHTML=`<div class="hs"><div class="hs-w" data-go="0"><div class="w-k">Psihologia interfe\u021Belor</div><b>11 sta\u021Bii</b><span>De ce ape\u0219i unde ape\u0219i.</span></div>
    <div class="hs-dock"><i style="background:#2e9e4f"></i><i style="background:#2f7de1"></i><i style="background:#e84a27"></i><i style="background:#262930"></i></div></div>`,e.group.add(r);let o=fn(`<div class="w-k">Prezentarea respect\u0103 regulile</div>${["\u021Ainte de cel pu\u021Bin 44 px","Contrast de cel pu\u021Bin 4,5 : 1","Niciun mesaj doar prin culoare"].map(d=>`<div class="rl on"><i></i>${d}</div>`).join("")}`,300,140);o.position.set(-3.2,1.9,2.2),e.group.add(o);let c=nr.map(([d,p],m)=>{let f=hi(`${Yo(d,50)}<span>${p}</span>`,"hs-ic");f.dataset.go=m+1;let v=pi(f,74,80),g=m%4,u=Math.floor(m/4),y=50+g*56.7,_=186+u*90,x={x:i.x+(y-s/2)*Nt,y:i.y-(_-a/2)*Nt,z:i.z+.06},R=m/nr.length*Math.PI*2,E={x:i.x-1.5+Math.cos(R)*9.5,y:i.y+.4+Math.sin(R)*6.2,z:i.z+2.2+Math.sin(R*2)*1.2};return v.position.set(x.x,x.y,x.z),e.group.add(v),{o:v,home:x,out:E,i:m}}),l=!1,h=0;return e.toggleExplode=async()=>{l=!l,await Promise.all(c.map(d=>it(d.i*.03).then(()=>{let p=l?d.home:d.out,m=l?d.out:d.home;return ht(.7,f=>{d.o.position.set(p.x+(m.x-p.x)*f,p.y+(m.y-p.y)*f,p.z+(m.z-p.z)*f),d.o.scale.setScalar(Nt*(l?1+.6*f:1.6-.6*f))},ot.outBack)})))},e.update=d=>{t.update(d,e.here),h+=d,l&&c.forEach(p=>{p.o.position.y=p.out.y+Math.sin(h*.9+p.i)*.18})},e}var Rt=n=>document.querySelector(n),bb=new URLSearchParams(location.search),zn=bb.has("lite")||localStorage.getItem("sd-lite")==="1",ff=Rt("#gl"),nn=new co({canvas:ff,antialias:!0,alpha:!0,powerPreference:"high-performance"});nn.setClearColor(0,0);nn.toneMapping=fu;nn.toneMappingExposure=1;nn.shadowMap.enabled=!0;nn.shadowMap.type=Ao;var mf=15987180,At=new Vs,ec={near:38,far:125};At.fog=new lo(mf,ec.near,ec.far);var Mb=new Gs(nn);At.environment=Mb.fromScene(new Ho,.04).texture;At.environmentIntensity=.45;var gf=40,lt=new Wt(gf,innerWidth/innerHeight,.1,2500);lt.position.set(0,60,260);lp(lt);var Xu=new wo(16777215,14538440,.72);At.add(Xu);var mn=new qa(16775406,1.55);mn.castShadow=!0;mn.shadow.mapSize.set(2048,2048);mn.shadow.radius=4;mn.shadow.bias=-4e-4;mn.shadow.normalBias=.02;Object.assign(mn.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:120});var rr=new qa(14477045,.45);At.add(mn,mn.target,rr,rr.target);var oc=new Q(new Pi(600,96),new Mo({color:1316120,opacity:.2}));oc.rotation.x=-Math.PI/2;oc.position.y=yt+.002;oc.receiveShadow=!0;At.add(oc);var Zu=new Uo;Rt("#labels").appendChild(Zu.domElement);var cc=new zo;Rt("#screens").appendChild(cc.domElement);cc.domElement.style.pointerEvents="none";var wt=new Fo(lt,ff);wt.enableDamping=!0;wt.dampingFactor=.08;wt.enablePan=!1;wt.rotateSpeed=.5;wt.zoomSpeed=.7;wt.maxPolarAngle=Math.PI*.48;wt.enabled=!1;var Ke=[Dp(),Up(),Np(),zp(),Fp(),Hp(),kp(),Gp(),Vp(),$p(),Hu(),qp(),Yp(),Zp()],zi=Ke.length,jp=120,ca=n=>String(n).padStart(2,"0"),lc=[];Ke.forEach((n,e)=>{let t=e/zi*Math.PI*2;if(n.index=e,n.group.position.set(Math.sin(t)*jp,0,Math.cos(t)*jp),n.group.rotation.y=t,n.stage=new Ie,[...n.group.children].filter(s=>!s.userData.isSet).forEach(s=>n.stage.add(s)),n.group.add(n.stage),n.lift&&(n.stage.position.y=n.lift),n.podium!==!1){let s={w:24,d:9,...n.podium||{}};n.group.add(mp(s));let a=gp();a.position.x=s.x||0,n.group.add(a)}let i=Bo(`<span>${ca(e)}</span>${n.short}`,"lbl big",!0);i.position.set(0,20,0),i.visible=!1,i.element.addEventListener("click",()=>tn(e)),n.group.add(i),lc.push(i),n.onCode=s=>{s===Ke[et]&&document.body.classList.contains("code-open")&&Sf(s)},n.onStatus=(s,a)=>{s!==Ke[et]||Lt||($u.innerHTML=a)},At.add(n.group),us(n,!1),n.setLite?.(zn)});var uc=[];Ke.forEach(n=>n.group.traverse(e=>{(e.isPointLight||e.isSpotLight)&&uc.push({o:e,st:n})}));var vf=n=>Math.max(0,...Ke.map(e=>uc.filter(t=>t.st===e&&t.o[n]).length)),Ui={point:[],spot:[]};for(let n=0;n<vf("isPointLight");n++){let e=new Vn(16777215,0);Ui.point.push(e),At.add(e)}for(let n=0;n<vf("isSpotLight");n++){let e=new $a(16777215,0);Ui.spot.push(e),At.add(e,e.target)}uc.forEach(({o:n})=>{n.layers.set(31),n.castShadow=!1});var Jp=new I;function Eb(n){for(let e=n;e;e=e.parent)if(!e.visible)return!1;return!0}function Sb(){let n=0,e=0;for(let{o:t}of uc){if(!(t.intensity>0)||!Eb(t))continue;let i=t.isSpotLight?Ui.spot[e++]:Ui.point[n++];i&&(t.updateWorldMatrix(!0,!1),i.position.copy(t.getWorldPosition(Jp)),i.color.copy(t.color),i.intensity=t.intensity,i.distance=t.distance,i.decay=t.decay,t.isSpotLight&&(i.angle=t.angle,i.penumbra=t.penumbra,t.target.updateWorldMatrix(!0,!1),i.target.position.copy(t.target.getWorldPosition(Jp))))}for(let t=n;t<Ui.point.length;t++)Ui.point[t].intensity=0;for(let t=e;t<Ui.spot.length;t++)Ui.spot[t].intensity=0}function us(n,e){n.labelsOn=e,n.group.traverse(t=>{t.isCSS2DObject&&!lc.includes(t)&&(t.visible=e)})}function ju(n){return n.group.updateMatrixWorld(!0),{pos:n.group.localToWorld(new I(...n.view.pos)),target:n.group.localToWorld(new I(...n.view.target))}}var qn=new Wt,Yn=new I;function xf(n){let e=n.layout==="hero",t=e?n.hero:n.panel,i=e?t.kicker:`${n.short} \xB7 ${n.index} din ${zi-1}`,s=!e&&t.hook?`<div class="hook"><i></i>${t.hook}</div>`:"";return`<div class="idx">${i}</div>${s}<h1>${t.title}</h1><p>${e?t.sub:t.line}</p>`}function wb(n){let e=document.body,t={hero:e.classList.contains("hero-mode"),theme:e.dataset.theme,tin:e.classList.contains("text-in"),tout:e.classList.contains("text-out")},i=document.createElement("div");i.innerHTML=xf(n),or.removeAttribute("id"),i.id="slide",e.append(i),e.classList.toggle("hero-mode",n.layout==="hero"),e.classList.remove("text-in","text-out"),e.dataset.theme=n.theme||"base";let s={l:1/0,t:1/0,r:-1/0,b:-1/0},a=document.createRange();for(let r of i.children){a.selectNodeContents(r);let o=r.classList.contains("hook")?[r.getBoundingClientRect()]:[...a.getClientRects()];for(let c of o)c.width&&(s.l=Math.min(s.l,c.left),s.t=Math.min(s.t,c.top),s.r=Math.max(s.r,c.right),s.b=Math.max(s.b,c.bottom))}return i.remove(),or.id="slide",e.classList.toggle("hero-mode",t.hero),e.classList.toggle("text-in",t.tin),e.classList.toggle("text-out",t.tout),e.dataset.theme=t.theme,s}function Tb(n,e,t){let i=ju(n);qn.fov=lt.fov,qn.near=lt.near,qn.far=lt.far,qn.aspect=e/t,qn.position.copy(i.pos),qn.lookAt(i.target),qn.updateProjectionMatrix(),qn.updateMatrixWorld(!0),n.group.updateMatrixWorld(!0);let s=[],a=(r,o,c,l,h)=>{if(Yn.set(o,c,l).applyMatrix4(h).project(qn),Yn.z>1||Yn.z<-1)return;let d=(Yn.x+1)/2*e,p=(1-Yn.y)/2*t;r.l=Math.min(r.l,d),r.r=Math.max(r.r,d),r.t=Math.min(r.t,p),r.b=Math.max(r.b,p)};for(let r of n.stage.children){if(r.isCSS2DObject||r.userData.noFit||!r.visible&&r.userData._by===void 0)continue;let o={l:1/0,t:1/0,r:-1/0,b:-1/0};r.traverse(c=>{for(let l=c;l&&l!==r;l=l.parent)if(!l.visible&&!l.userData.css&&!l.isCSS2DObject)return;if(c.isCSS2DObject){let l=Math.max(60,c.element.offsetWidth||110),h=Math.max(20,c.element.offsetHeight||24);if(Yn.setFromMatrixPosition(c.matrixWorld).project(qn),Yn.z>1||Yn.z<-1)return;let d=(Yn.x+1)/2*e,p=(1-Yn.y)/2*t;o.l=Math.min(o.l,d-l/2),o.r=Math.max(o.r,d+l/2),o.t=Math.min(o.t,p-h/2),o.b=Math.max(o.b,p+h/2);return}if(c.isCSS3DObject){let l=parseFloat(c.element.style.width)||c.element.offsetWidth,h=parseFloat(c.element.style.height)||c.element.offsetHeight;for(let[d,p]of[[-l/2,-h/2],[l/2,-h/2],[-l/2,h/2],[l/2,h/2]])a(o,d,p,0,c.matrixWorld)}else if(c.isMesh&&c.geometry){c.geometry.boundingBox||c.geometry.computeBoundingBox();let l=c.geometry.boundingBox;for(let h of[l.min.x,l.max.x])for(let d of[l.min.y,l.max.y])for(let p of[l.min.z,l.max.z])a(o,h,d,p,c.matrixWorld)}}),o.r>o.l&&s.push(o)}return s}function Ju(n){let e=innerWidth,t=innerHeight,i=e*(n.layout==="hero"?.16:.1);if(n.fit={shift:i,zoom:1,key:`${e}x${t}`},e<900||n.noFit)return;let s=wb(n);if(!(s.r>s.l))return;n.fit.textR=s.r;let a=Tb(n,e,t).filter(h=>h.r-h.l<e*.75),r=28,o=e-64,c=e/2,l=t/2;for(let h=1;h>=.699;h-=.025){let d=-1/0,p=1/0;for(let m of a){let f=c+(m.l-c)*h,v=c+(m.r-c)*h,g=l+(m.t-l)*h,u=l+(m.b-l)*h;p=Math.min(p,o-v),u>s.t-8&&g<s.b+8&&(d=Math.max(d,s.r+r-f))}if(d<=p||h<.71){n.fit.zoom=h,n.fit.shift=Math.max(d,Math.min(i,p)),n.fit.debug={T:s,n:a.length,lo:d,hi:p},n.fit.textR=s.r;return}}}var Ku=n=>((!n.fit||n.fit.key!==`${innerWidth}x${innerHeight}`)&&Ju(n),n.fit),Bu=1,Ab=new I(18,32,22),Ko=new I,Rb=new I(-20,14,-16),fi={sun:new I,at:new I,fill:new I};function tc(n,e=!1){n.group.updateMatrixWorld(!0),fi.at.copy(n.group.position),fi.sun.copy(n.group.localToWorld(Ab.clone())),fi.fill.copy(n.group.localToWorld(Rb.clone())),e&&(mn.position.copy(fi.sun),Ko.copy(fi.at),rr.position.copy(fi.fill))}var sr=0;function yf(n,e,t){let i=++sr;wt.enabled=!1;let s=lt.position.clone(),a=wt.target.clone(),r=s.distanceTo(n),o=s.clone().add(n).multiplyScalar(.5);o.y+=Math.min(10,r*.1),t=t??.8+Math.min(.6,r/250);let c=ht(t,l=>{if(i!==sr)return;let h=(1-l)*(1-l),d=2*(1-l)*l,p=l*l;lt.position.set(s.x*h+o.x*d+n.x*p,s.y*h+o.y*d+n.y*p,s.z*h+o.z*d+n.z*p),lt.fov=gf*(1+.12*Math.sin(Math.PI*l)),lt.updateProjectionMatrix(),wt.target.lerpVectors(a,e,l),lt.lookAt(wt.target)},ot.outQuint).then(()=>i!==sr?!1:(wt.enabled=!0,wt.update(),!0));return{id:i,dur:t,done:c}}var nc={...ec},_f=new We(mf),Qu=document.createElement("div");Qu.id="backdrop";Qu.innerHTML=Object.keys(ia).map(n=>`<i class="bd-${n}"></i>`).join("");document.body.prepend(Qu);function ic(n){let e=!Lt&&n?.theme||"base";document.body.dataset.theme=e,_f.set(ia[e].fog),bf.set(ia[e].sun);let t=ia[e];la.sun=t.sunI??1.55,la.hemi=t.hemiI??.72,la.env=t.envI??.45}var la={sun:1.55,hemi:.72,env:.45},bf=new We(16775406),et=-1,Lt=!1;function tn(n,e={}){if(n=Math.max(0,Math.min(zi-1,n)),n===et&&!Lt&&!e.force)return;lr();let t=Ke[et];t&&(us(t,!1),t.leave?.(),sc(t)),Lt&&(Lt=!1,document.body.classList.remove("overview"),lc.forEach(r=>{r.visible=!1})),td(),document.body.classList.remove("code-open"),et=n,id();let i=Ke[n];Ke.forEach(r=>{r.here=r===i}),ic(i),Lb(),Tf(),Object.assign(nc,ec,i.theme&&ia[i.theme].fogDist||{}),wt.minDistance=8,wt.maxDistance=60,tc(i);let s=ju(i),a=yf(s.pos,s.target,e.dur);Cb(i),it(a.dur*.6).then(()=>{a.id===sr?Pb(i):sc(i)}),it(a.dur*.65).then(()=>{a.id===sr&&Ib(i)}),a.done.then(r=>{r&&(us(i,!0),i.entered||(i.entered=!0,i.firstEnter?.()),i.enter?.())})}var ed=n=>n.stage.children.filter(e=>!e.isCSS2DObject&&(e.visible||e.userData._by!==void 0));function Cb(n){n.down||(n.down=!0,n.busy=!0,ed(n).forEach(e=>{e.userData._by=e.position.y,e.userData._ba=e.userData.alpha??1,e.position.y=e.userData._by-.6,Xn(e,0)}))}function sc(n){n.down&&(n.down=!1,n.busy=!1,ed(n).forEach(e=>{e.userData._by!==void 0&&(e.position.y=e.userData._by,Xn(e,e.userData._ba),delete e.userData._by)}))}function Pb(n){if(!n.down)return;let e=ed(n),t=n.buildToken=(n.buildToken??0)+1;e.forEach((i,s)=>{let a=i.userData._by,r=i.userData._ba;a!==void 0&&it(s*.045).then(()=>ht(.42,o=>{n.buildToken!==t||!n.down||(i.position.y=a-.6*(1-o),Xn(i,r*Math.min(1,o*1.6)))},ot.outQuint))}),it(e.length*.045+.45).then(()=>{n.buildToken===t&&sc(n)})}function ac(){if(Lt){tn(et,{force:!0});return}lr(),Lt=!0,td();let n=Ke[et];n&&(us(n,!1),n.leave?.(),sc(n)),document.body.classList.add("overview"),Ke.forEach(e=>{e.here=!1}),ic(null),lc.forEach(e=>{e.visible=!0}),Object.assign(nc,{near:300,far:900}),wt.minDistance=60,wt.maxDistance=700,Tf(),yf(new I(0,230,250),new I(0,0,0),2)}var or=Rt("#slide"),ar=Rt("#demo"),$u=Rt("#demo .feedback"),oa=Rt("#demo .actions"),Gu=Rt("#details .d-inner"),Mf=Rt("#jump"),Kp={js:[[/\/\/.*$/,"c"],[/"[^"]*"|'[^']*'|`[^`]*`/,"s"],[/\b(const|let|var|function|return|for|of|if|else|while|new|null|true|false|await|async|addEventListener)\b/,"k"],[/\b\d+(\.\d+)?\b/,"n"]],css:[[/\/\*.*?\*\/|\/\*.*$/,"c"],[/"[^"]*"|'[^']*'/,"s"],[/^\s*[.#@a-zA-Z][^{:;]*(?=\{)/,"t"],[/[a-z-]+(?=\s*:)/,"p"],[/#[0-9a-fA-F]{3,8}\b|-?\b\d+(\.\d+)?(px|s|%|deg|em|rem)?\b/,"n"]],html:[[/<!--.*?-->|<!--.*$/,"c"],[/"[^"]*"/,"s"],[/<\/?[a-zA-Z0-9-]+|\/?>/,"t"],[/\b[a-z-]+(?==)/,"p"]]};function Ef(n,e="js"){let t=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),i=Kp[e]||Kp.js;return n.split(`
`).map(s=>{let a="",r=0;for(;r<s.length;){let o=null;for(let[c,l]of i){let h=new RegExp(c.source,"g");h.lastIndex=r;let d=h.exec(s);d&&d[0].length&&(!o||d.index<o.i)&&(o={i:d.index,s:d[0],cls:l})}if(!o){a+=t(s.slice(r));break}a+=t(s.slice(r,o.i))+`<span class="${o.cls}">${t(o.s)}</span>`,r=o.i+o.s.length}return a}).join(`
`)}var Qp=Rt("#code");function Sf(n){let e=n?.panel;if(!e?.code){document.body.classList.remove("code-open");return}Qp.querySelector(".cc-t").textContent=e.codeTitle||{css:"style.css",html:"index.html",js:"script.js"}[e.lang||"js"],Qp.querySelector("pre").innerHTML=Ef(e.code,e.lang)}function qu(n){let e=Ke[et];if(!e?.panel?.code||Lt)return;let t=n??!document.body.classList.contains("code-open");t&&(Sf(e),document.body.classList.remove("details-open")),document.body.classList.toggle("code-open",t)}function Lb(){document.body.classList.remove("text-in"),document.body.classList.add("text-out")}function Ib(n){let e=n.layout==="hero";document.body.classList.toggle("hero-mode",e),or.innerHTML=xf(n),document.body.style.setProperty("--slide-r",`${Math.round(Ku(n).textR||0)}px`),Db(n),Ub(n),document.body.classList.remove("text-out"),or.offsetWidth,document.body.classList.add("text-in"),wf()}function wf(){if(!document.body.classList.contains("hero-mode")){ar.style.top="";return}ar.style.top=`${or.getBoundingClientRect().bottom+30}px`}function Db(n){if(oa.innerHTML="",n.layout==="hero"){$u.innerHTML=`<span class="hint">${n.hero.hint}</span>`,n.hero.buttons.forEach(e=>{let t=document.createElement("button");t.className=e.primary?"primary":"",t.innerHTML=`<span>${e.label}</span>`,t.addEventListener("click",()=>{t.blur(),e.go==="next"&&tn(et+1),e.go==="first"&&tn(0),e.go==="map"&&ac(),e.go==="explode"&&n.toggleExplode?.()}),oa.append(t)});return}if($u.innerHTML=n._status||"",oa.classList.toggle("compact",n.actions.length>=5),n.actions.forEach((e,t)=>{let i=document.createElement("div");i.className="act"+(e.input!==void 0?" with-input":"");let s=document.createElement("button");t===0&&(s.className="primary"),s.innerHTML=`<kbd>${t+1}</kbd><span>${e.label}</span>`;let a=null;e.input!==void 0&&(a=document.createElement("input"),a.value=e.input,a.spellcheck=!1,a.addEventListener("keydown",o=>{o.stopPropagation(),o.key==="Enter"&&(o.preventDefault(),r()),o.key==="Escape"&&a.blur()}),a.addEventListener("input",()=>{e.input=a.value}));let r=()=>Fb(n,e,a?a.value:void 0);s.addEventListener("click",()=>{r(),s.blur()}),i.append(s),a&&i.append(a),oa.append(i),e._trigger=r,e._input=a}),n.panel?.code){let e=document.createElement("button");e.className="codebtn",e.title="Codul din spate (C)",e.innerHTML="<kbd>C</kbd><span>&lt;/&gt; Codul</span>",e.addEventListener("click",()=>{qu(),e.blur()}),oa.append(e)}if(n.reset){let e=document.createElement("button");e.className="reset",e.title="Reset (R)",e.innerHTML="<span>Reset</span>",e.addEventListener("click",()=>{Cf(n),e.blur()}),oa.append(e)}}function Ub(n){let e=n.panel;if(document.body.classList.toggle("no-details",!e),!e){Gu.innerHTML="";return}Gu.innerHTML=`
    <div class="idx">${e.kicker}</div>
    <h2>${e.title}</h2>
    ${e.lead?`<p class="lead">${e.lead}</p>`:""}
    ${e.bullets?`<ul>${e.bullets.map(t=>`<li>${t}</li>`).join("")}</ul>`:""}
    ${e.html||""}
    ${e.code?`<pre class="code">${Ef(e.code,e.lang)}</pre>`:""}
    ${e.note?`<p class="note">${e.note}</p>`:""}
    ${Nb(n)}`,Gu.scrollTop=0}function Nb(n){let e=ea[n.id];return!e||!e.simplu?"":`<div class="gm">
    <div class="gm-card"><div class="gm-h">Pe \xEEn\u021Belesul tuturor</div><p>${e.simplu}</p></div>
    <div class="gm-card"><div class="gm-h">Informa\u021Bia, cu surse</div><p>${e.info}</p></div>
    ${e.q?`<div class="gm-card q"><div class="gm-h">\xCEntrebare probabil\u0103</div><p><b>${e.q}</b></p><p>${e.a}</p></div>`:""}
  </div>`}var Ni=Rt("#note"),Qo=0;function zb(n){clearTimeout(Qo),Ni.classList.remove("show");let e=ea[n?.id];!e?.stiai||Lt||(Qo=setTimeout(()=>{Ke[et]!==n||Lt||(Ni.querySelector(".nt-b").innerHTML=e.stiai,Ni.classList.add("show"),Qo=setTimeout(()=>Ni.classList.remove("show"),9e3))},900))}function lr(){clearTimeout(Qo),Ni.classList.remove("show")}Ni.addEventListener("click",lr);function Ob(){Ni.classList.contains("show")?lr():zb(Ke[et])}function cr(n){let e=n??!document.body.classList.contains("details-open");e&&document.body.classList.remove("code-open"),document.body.classList.toggle("details-open",e&&!document.body.classList.contains("no-details"))}function Tf(){Rt("#count").textContent=Lt?"Hart\u0103":`${ca(Math.max(et,0))} / ${ca(zi-1)}`,[...Mf.children].forEach((e,t)=>e.classList.toggle("active",t===et)),[...Af.children].forEach((e,t)=>e.classList.toggle("active",t===et&&!Lt)),Rt("#progress i").style.width=`${Math.max(et,0)/(zi-1)*100}%`;let n=Rt("#mark");n.classList.remove("show"),clearTimeout(ef),ef=setTimeout(()=>{n.textContent=ca(Math.max(et,0)),n.classList.toggle("show",!Lt&&Ke[et]?.layout!=="hero")},260)}var ef=0,Af=Rt("#dots");Ke.forEach((n,e)=>{let t=document.createElement("button");t.innerHTML=`<i></i><span>${ca(e)} ${n.short}</span>`,t.setAttribute("aria-label",`Sta\u021Bia ${e}: ${n.short}`),t.addEventListener("click",()=>{tn(e),t.blur()}),Af.append(t)});Ke.forEach((n,e)=>{let t=document.createElement("button");t.innerHTML=`<span class="n">${ca(e)}</span>${n.short}`,t.addEventListener("click",()=>{tn(e),t.blur()}),Mf.append(t)});function td(){document.body.classList.remove("jump-open")}Rt("#count").addEventListener("click",n=>{document.body.classList.toggle("jump-open"),n.currentTarget.blur()});Rt("#prev").addEventListener("click",n=>{tn(et-1),n.currentTarget.blur()});Rt("#next").addEventListener("click",n=>{tn(et+1),n.currentTarget.blur()});Rt("#dhint").addEventListener("click",()=>cr());Rt("#details .close").addEventListener("click",()=>cr(!1));function Rf(n){document.querySelectorAll("#demo .actions .act > button").forEach((e,t)=>e.classList.toggle("primary",t===n))}async function Fb(n,e,t){if(!(n!==Ke[et]||Lt)){if(n.busy){ar.classList.remove("nudge"),ar.offsetWidth,ar.classList.add("nudge");return}e.keepMark||Rf(n.actions.indexOf(e)),n.busy=!0,document.body.classList.add("busy");try{await e.run(t)}catch(i){console.error(i)}n.busy=!1,document.body.classList.remove("busy")}}function Cf(n){!n?.reset||n.busy||(n.reset(),n===Ke[et]&&Rf(n.markOnReset??0),us(n,n.labelsOn))}var tf=0;function Yu(n){let e=Rt("#toast");e.textContent=n,e.classList.add("show"),clearTimeout(tf),tf=setTimeout(()=>e.classList.remove("show"),3200)}function Hb(){document.body.classList.toggle("clean")}function kb(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}function Pf(){nn.setPixelRatio(zn?1:Math.min(devicePixelRatio,1.75)),nn.shadowMap.autoUpdate=!zn,nn.shadowMap.needsUpdate=!0,Ke.forEach(n=>n.setLite?.(zn)),document.body.classList.toggle("lite",zn),Df()}function nd(n,e=!0){zn=n,e&&localStorage.setItem("sd-lite",zn?"1":"0"),Pf()}var mi=null;function id(){mi&&!mi.closed&&mi.postMessage({type:"notite",i:et,w:innerWidth,h:innerHeight},"*")}addEventListener("resize",()=>id());var ir={el:null};function Bb(n){let e=n.x*innerWidth,t=n.y*innerHeight,i=n.x>=0?document.elementFromPoint(e,t):null,s={clientX:e,clientY:t,screenX:e,screenY:t,bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:1,pointerType:"mouse",isPrimary:!0,button:0},a=(r,o,c)=>{if(!r)return;let l=o.startsWith("pointer")?PointerEvent:o==="wheel"?WheelEvent:MouseEvent;r.dispatchEvent(new l(o,{...s,...c}))};if(n.kind==="wheel"){a(i,"wheel",{deltaY:n.dy||0,deltaX:n.dx||0,deltaMode:0,buttons:0});return}if(n.kind==="down")ir.el=i,a(i,"pointerdown",{buttons:1}),a(i,"mousedown",{buttons:1});else if(n.kind==="move")a(ir.el,"pointermove",{buttons:1}),a(ir.el,"mousemove",{buttons:1});else if(n.kind==="up"){let r=ir.el;ir.el=null,a(r,"pointerup",{buttons:0}),a(r,"mouseup",{buttons:0}),i&&r&&(r===i||r.contains(i)||i.contains(r))&&a(i,"click",{buttons:0,detail:1})}}function Gb(){if(mi&&!mi.closed){mi.focus();return}mi=window.open("notite.html","notite","popup,width=1280,height=800")}addEventListener("message",n=>{let e=n.data;!e||!mi||n.source!==mi||(e.type==="notite-ready"?id():e.type==="notite-ptr"&&typeof e.x=="number"?Bb(e):e.type==="notite-key"&&typeof e.key=="string"&&document.body.dispatchEvent(new KeyboardEvent("keydown",{key:e.key,bubbles:!0})))});var gi=document.createElement("div");gi.innerHTML='<svg viewBox="0 0 24 24" style="display:block;width:clamp(26px,3.4vh,44px);height:auto"><path d="M4 2.5 L4 19.5 L8.6 15.3 L11.6 21.8 L14.4 20.5 L11.4 14.1 L17.8 14.1 Z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>';gi.style.cssText="position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;display:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.35));transform-origin:4px 2px;transition:scale 0.08s;";document.body.appendChild(gi);var Lf=document.createElement("style");Lf.textContent="html.share-cur, html.share-cur * { cursor: none !important; }";document.head.appendChild(Lf);var ua=localStorage.getItem("share-cursor")==="1";function If(n){ua=n,localStorage.setItem("share-cursor",n?"1":"0"),document.documentElement.classList.toggle("share-cur",n),n||(gi.style.display="none")}If(ua);addEventListener("pointermove",n=>{!ua||!n.isTrusted||(gi.style.display="block",gi.style.translate=`${n.clientX-4}px ${n.clientY-2}px`)},{capture:!0,passive:!0});addEventListener("pointerdown",n=>{ua&&n.isTrusted&&(gi.style.scale="0.85")},!0);addEventListener("pointerup",n=>{n.isTrusted&&(gi.style.scale="1")},!0);document.documentElement.addEventListener("mouseleave",()=>{gi.style.display="none"});addEventListener("keydown",n=>{if(n.target.matches("input, textarea")||n.ctrlKey||n.metaKey||n.altKey)return;let e=n.key;if(e==="ArrowRight"||e==="PageDown"||e===" ")n.preventDefault(),tn(Lt?et:et+1,{force:Lt});else if(e==="ArrowLeft"||e==="PageUp")n.preventDefault(),tn(Lt?et:et-1,{force:Lt});else if(e==="Home")tn(0);else if(e==="End")tn(zi-1);else if(e==="d"||e==="D")cr();else if(e==="h"||e==="H")Hb();else if(e==="o"||e==="O")ac();else if(e==="Escape"){if(Ni.classList.contains("show")){lr();return}document.body.classList.contains("code-open")?qu(!1):document.body.classList.contains("details-open")?cr(!1):document.body.classList.contains("jump-open")?td():Lt&&ac()}else if(e==="l"||e==="L")nd(!zn),Yu(zn?"Mod Lite: f\u0103r\u0103 umbre, rezolu\u021Bie mai mic\u0103":"Mod complet");else if(e==="f"||e==="F")kb();else if(e==="i"||e==="I")Ob();else if(e==="n"||e==="N")Gb();else if(e==="m"||e==="M")If(!ua),Yu(ua?"Cursorul se vede pe share":"Cursor normal");else if(e==="c"||e==="C")qu();else if(e==="r"||e==="R")Cf(Ke[et]);else if(/^[1-9]$/.test(e)){let t=Ke[et]?.actions[+e-1];t?._trigger&&t._trigger()}});addEventListener("pointermove",n=>{Ja.x=n.clientX/innerWidth*2-1,Ja.y=n.clientY/innerHeight*2-1});function Df(){let n=innerWidth,e=innerHeight;nn.setSize(n,e,!1),Zu.setSize(n,e),cc.setSize(n,e),lt.aspect=n/e,lt.updateProjectionMatrix(),wf(),sd&&(Ke.forEach(Ju),Ke[et]&&document.body.style.setProperty("--slide-r",`${Math.round(Ke[et].fit.textR||0)}px`))}addEventListener("resize",Df);var Vu=0;function Vb(){let n=Ke[et];if(Lt||!n||innerWidth<900)return 0;let e=document.body.classList,t=e.contains("clean")?0:Ku(n).shift;return e.contains("details-open")&&(t-=Math.min(420,innerWidth*.34)/2+innerWidth*.04),e.contains("code-open")&&(t-=Math.min(600,innerWidth*.4)/2+innerWidth*.03),t}var sd=!1,Wb=0,nf=performance.now(),Wu=0,sf=0,af=0,rf=!1;function Uf(n){cp(n);for(let s of Ke)s.update?.(n);Sb(),zn&&++Wb%8===0&&(nn.shadowMap.needsUpdate=!0);let e=Math.min(1,n*3);mn.position.lerp(fi.sun,e),Ko.lerp(fi.at,e),mn.target.position.copy(Ko),rr.position.lerp(fi.fill,e),rr.target.position.copy(Ko),At.fog.near+=(nc.near-At.fog.near)*Math.min(1,n*2.5),At.fog.far+=(nc.far-At.fog.far)*Math.min(1,n*2.5),At.fog.color.lerp(_f,Math.min(1,n*2.5)),mn.color.lerp(bf,Math.min(1,n*2.5));let t=Math.min(1,n*2.5);mn.intensity+=(la.sun-mn.intensity)*t,Xu.intensity+=(la.hemi-Xu.intensity)*t,At.environmentIntensity+=(la.env-At.environmentIntensity)*t,wt.enabled&&wt.update(),Vu+=(Vb()-Vu)*Math.min(1,n*5);let i=Lt||!Ke[et]||document.body.classList.contains("clean")?1:Ku(Ke[et]).zoom;Bu+=(i-Bu)*Math.min(1,n*4),lt.zoom=Bu,lt.setViewOffset(innerWidth,innerHeight,-Vu,0,innerWidth,innerHeight)}var of=new I,cf=new I,lf=new I,Xb=new I;function $b(){let n=At.fog.near,e=At.fog.far;for(let t of Ke){if(t.screens||(t.screens=[],t.group.traverse(r=>{r.isCSS3DObject&&(t.screens.push(r),r.element.classList.add(`st-${t.index}`))})),!t.screens.length)continue;for(let r of t.screens){r.getWorldPosition(cf),r.getWorldDirection(lf);let o=Xb.subVectors(lt.position,cf).dot(lf)<0;r.userData.back!==o&&(r.userData.back=o,r.element.style.visibility=o?"hidden":"")}t.group.getWorldPosition(of);let i=lt.position.distanceTo(of),s=Math.max(0,Math.min(1,1-(i-n)/(e-n))),a=Math.round(s*50)/50;if(t._fog!==a){t._fog=a;for(let r of t.screens)r.userData.fog=a,r.element.style.display=a<=.01?"none":"",r.element.style.opacity=(r.userData.a3??1)*a}}}var Nf={0:[[".mw","next"]],3:[[".heat",2],[".vB",1],[".vA",0]],4:[[".nw","news"]],6:[[".ab-r",1],[".ab-win",1]],7:[[".wdg:has(.rl)",2]],9:[[".sp-load",0],[".pf-img",0]],11:[[".e07",0],[".e13",1],[".e14",2],[".e25",3]],12:[1,2,3,4,5].map(n=>[`.qz-dots i:nth-child(${n})`,n-1])};{let n=Object.entries(Nf).flatMap(([t,i])=>i.map(([s])=>`.st-${t} ${s}`)),e=document.createElement("style");e.textContent=`${n.join(",")} { pointer-events: auto; cursor: pointer; }
${n.map(t=>`${t}:hover`).join(",")} { filter: brightness(0.96); }`,document.head.append(e)}Rt("#screens").addEventListener("click",n=>{let e=Ke[et];if(!e||Lt)return;let t=r=>{r.classList.add("pressed"),setTimeout(()=>r.classList.remove("pressed"),140)},i=n.target.closest("[data-go]");if(i){t(i),tn(+i.dataset.go);return}let s=n.target.closest("[data-act]");if(s){t(s),e.actions[+s.dataset.act]?._trigger?.();return}let a=n.target.closest("[data-tap]");if(a){a.dataset.nofx||t(a),e.onTap?.(a.dataset.tap,a,n);return}if(n.target.closest(`.st-${et}`)){for(let[r,o]of Nf[et]||[])if(n.target.closest(r)){o==="next"?tn(et+1):typeof o=="string"?e.onTap?.(o,n.target,n):e.actions[o]?._trigger?.();return}}});var Di={x:0,y:0,t:0},uf=new I,df=new I,hf=new I,ad=!1;wt.addEventListener("start",()=>{ad=!0});wt.addEventListener("end",()=>{ad=!1});function rc(n=1/60){Di.t+=n;let e=!Lt&&!ad,t=Math.min(1,n*3);Di.x+=((e?Ja.x*.45:0)-Di.x)*t,Di.y+=((e?-Ja.y*.25+Math.sin(Di.t*.4)*.08:0)-Di.y)*t,hf.copy(lt.position),lt.matrixWorld.extractBasis(uf,df,new I),lt.position.addScaledVector(uf,Di.x).addScaledVector(df,Di.y),nn.render(At,lt),$b(),Zu.render(At,lt),cc.render(At,lt),lt.position.copy(hf)}async function qb(n){for(let e=0;e<n;e+=1/30)Uf(1/30),await Promise.resolve();rc()}nn.setAnimationLoop(n=>{let e=Math.min(.1,(n-nf)/1e3);nf=n,Uf(e),rc(e),!rf&&!zn&&sd&&document.visibilityState==="visible"&&(Wu+=e,Wu>3&&(af+=e,sf++),Wu>8&&(rf=!0,sf/af<28&&(nd(!0,!1),Yu("Am pornit modul Lite ca s\u0103 mearg\u0103 fluid."))))});Pf();tc(Ke[0],!0);window.__fit=()=>Ke.map(n=>({i:n.index,...n.fit}));window.__sd={camera:lt,controls:wt,stations:Ke,go:tn,scene:At,renderer:nn,advance:qb,toggleOverview:ac,setLite:nd,toggleDetails:cr};var pf=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function Yb(){let n=Rt("#loader .ld-bar i");n&&(n.style.animation="none",n.style.transform="none",n.style.width="0%",n.style.transition="width 0.2s");let e=["Inter","JetBrains Mono","Plus Jakarta Sans","Space Grotesk"];await Promise.race([Promise.all(e.flatMap(i=>[400,500,600,700].map(s=>document.fonts?.load(`${s} 16px "${i}"`)))).catch(()=>{}),new Promise(i=>setTimeout(i,2500))]);try{await nn.compileAsync?.(At,lt)}catch{}At.traverse(i=>{(Array.isArray(i.material)?i.material:[i.material]).forEach(a=>{a&&["map","normalMap","roughnessMap","metalnessMap","emissiveMap","alphaMap","aoMap","bumpMap"].forEach(r=>{a[r]?.isTexture&&nn.initTexture(a[r])})})}),document.querySelectorAll("video").forEach(i=>{i.preload!=="auto"&&(i.preload="auto")});let t={pos:lt.position.clone(),target:wt.target.clone()};for(let i=0;i<zi;i++){let s=Ke[i];ic(s),tc(s,!0);let a=ju(s);lt.position.copy(a.pos),wt.target.copy(a.target),lt.lookAt(a.target),us(s,!0),rc(),await pf(),us(s,!1),n&&(n.style.width=`${Math.round((i+1)/zi*100)}%`)}Ke.forEach(Ju),ic(Ke[0]),tc(Ke[0],!0),lt.position.copy(t.pos),wt.target.copy(t.target),lt.lookAt(t.target),rc(),await pf()}var Zb=()=>{sd=!0,Rt("#loader").classList.add("done"),tn(0,{dur:2.6})};Yb().catch(n=>console.error(n)).then(()=>setTimeout(Zb,250));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
