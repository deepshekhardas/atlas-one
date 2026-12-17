"use client";import{A as vt,B as Lt,a as wt,b as mt,c as dt,d as pt,e as ft,f as W,g as x,h as D,i as _t,j as ut,k as gt,l as k,m as et,n as X,o as P,p as yt,q as Et,r as ot,s as xt,t as Tt,u as Ot,v as V,w as St,x as it,y as G,z as Ct}from"./part-MWYWL7CE.js";import"./part-JDG7TU25.js";import"./part-PFE36AVQ.js";import{a as ht,b as ct}from"./part-RRCGISFU.js";import{c as K,f as l}from"./part-QPRNXGHT.js";l();l();l();function Y(){return Y=Object.assign?Object.assign.bind():function(s){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var r in e)({}).hasOwnProperty.call(e,r)&&(s[r]=e[r])}return s},Y.apply(null,arguments)}l();l();l();var j=parseInt("187".replace(/\D+/g,""));var rt=j>=125?"uv1":"uv2";l();var Ut=new k,q=new x,U=class extends Ot{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new et(t,3)),this.setAttribute("uv",new et(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,r=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),r.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let r=new V(e,6,1);return this.setAttribute("instanceStart",new P(r,3,0)),this.setAttribute("instanceEnd",new P(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,e=3){let r;t instanceof Float32Array?r=t:Array.isArray(t)&&(r=new Float32Array(t));let i=new V(r,e*2,1);return this.setAttribute("instanceColorStart",new P(i,e,0)),this.setAttribute("instanceColorEnd",new P(i,e,e)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Et(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new k);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Ut.setFromBufferAttribute(e),this.boundingBox.union(Ut))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new X),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let r=this.boundingSphere.center;this.boundingBox.getCenter(r);let i=0;for(let o=0,h=t.count;o<h;o++)q.fromBufferAttribute(t,o),i=Math.max(i,r.distanceToSquared(q)),q.fromBufferAttribute(e,o),i=Math.max(i,r.distanceToSquared(q));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};l();var R=class extends U{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,r=new Float32Array(2*e);for(let i=0;i<e;i+=3)r[2*i]=t[i],r[2*i+1]=t[i+1],r[2*i+2]=t[i+2],r[2*i+3]=t[i+3],r[2*i+4]=t[i+4],r[2*i+5]=t[i+5];return super.setPositions(r),this}setColors(t,e=3){let r=t.length-e,i=new Float32Array(2*r);if(e===3)for(let o=0;o<r;o+=e)i[2*o]=t[o],i[2*o+1]=t[o+1],i[2*o+2]=t[o+2],i[2*o+3]=t[o+3],i[2*o+4]=t[o+4],i[2*o+5]=t[o+5];else for(let o=0;o<r;o+=e)i[2*o]=t[o],i[2*o+1]=t[o+1],i[2*o+2]=t[o+2],i[2*o+3]=t[o+3],i[2*o+4]=t[o+4],i[2*o+5]=t[o+5],i[2*o+6]=t[o+6],i[2*o+7]=t[o+7];return super.setColors(i,e),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};l();var A=class extends xt{constructor(t){super({type:"LineMaterial",uniforms:ot.clone(ot.merge([it.common,it.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new W(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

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

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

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

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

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

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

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
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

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

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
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

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${j>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}};l();l();var st=new D,At=new x,Mt=new x,u=new D,g=new D,C=new D,nt=new x,at=new _t,y=new St,Dt=new x,Q=new k,J=new X,v=new D,L,z;function Pt(s,t,e){return v.set(0,0,-t,1).applyMatrix4(s.projectionMatrix),v.multiplyScalar(1/v.w),v.x=z/e.width,v.y=z/e.height,v.applyMatrix4(s.projectionMatrixInverse),v.multiplyScalar(1/v.w),Math.abs(Math.max(v.x,v.y))}function Rt(s,t){let e=s.matrixWorld,r=s.geometry,i=r.attributes.instanceStart,o=r.attributes.instanceEnd,h=Math.min(r.instanceCount,i.count);for(let n=0,c=h;n<c;n++){y.start.fromBufferAttribute(i,n),y.end.fromBufferAttribute(o,n),y.applyMatrix4(e);let p=new x,_=new x;L.distanceSqToSegment(y.start,y.end,_,p),_.distanceTo(p)<z*.5&&t.push({point:_,pointOnLine:p,distance:L.origin.distanceTo(_),object:s,face:null,faceIndex:n,uv:null,[rt]:null})}}function zt(s,t,e){let r=t.projectionMatrix,o=s.material.resolution,h=s.matrixWorld,n=s.geometry,c=n.attributes.instanceStart,p=n.attributes.instanceEnd,_=Math.min(n.instanceCount,c.count),m=-t.near;L.at(1,C),C.w=1,C.applyMatrix4(t.matrixWorldInverse),C.applyMatrix4(r),C.multiplyScalar(1/C.w),C.x*=o.x/2,C.y*=o.y/2,C.z=0,nt.copy(C),at.multiplyMatrices(t.matrixWorldInverse,h);for(let d=0,M=_;d<M;d++){if(u.fromBufferAttribute(c,d),g.fromBufferAttribute(p,d),u.w=1,g.w=1,u.applyMatrix4(at),g.applyMatrix4(at),u.z>m&&g.z>m)continue;if(u.z>m){let a=u.z-g.z,T=(u.z-m)/a;u.lerp(g,T)}else if(g.z>m){let a=g.z-u.z,T=(g.z-m)/a;g.lerp(u,T)}u.applyMatrix4(r),g.applyMatrix4(r),u.multiplyScalar(1/u.w),g.multiplyScalar(1/g.w),u.x*=o.x/2,u.y*=o.y/2,g.x*=o.x/2,g.y*=o.y/2,y.start.copy(u),y.start.z=0,y.end.copy(g),y.end.z=0;let I=y.closestPointToPointParameter(nt,!0);y.at(I,Dt);let N=ft.lerp(u.z,g.z,I),w=N>=-1&&N<=1,tt=nt.distanceTo(Dt)<z*.5;if(w&&tt){y.start.fromBufferAttribute(c,d),y.end.fromBufferAttribute(p,d),y.start.applyMatrix4(h),y.end.applyMatrix4(h);let a=new x,T=new x;L.distanceSqToSegment(y.start,y.end,T,a),e.push({point:T,pointOnLine:a,distance:L.origin.distanceTo(T),object:s,face:null,faceIndex:d,uv:null,[rt]:null})}}}var F=class extends yt{constructor(t=new U,e=new A({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,r=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let h=0,n=0,c=e.count;h<c;h++,n+=2)At.fromBufferAttribute(e,h),Mt.fromBufferAttribute(r,h),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+At.distanceTo(Mt);let o=new V(i,2,1);return t.setAttribute("instanceDistanceStart",new P(o,1,0)),t.setAttribute("instanceDistanceEnd",new P(o,1,1)),this}raycast(t,e){let r=this.material.worldUnits,i=t.camera;i===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;L=t.ray;let h=this.matrixWorld,n=this.geometry,c=this.material;z=c.linewidth+o,n.boundingSphere===null&&n.computeBoundingSphere(),J.copy(n.boundingSphere).applyMatrix4(h);let p;if(r)p=z*.5;else{let m=Math.max(i.near,J.distanceToPoint(L.origin));p=Pt(i,m,c.resolution)}if(J.radius+=p,L.intersectsSphere(J)===!1)return;n.boundingBox===null&&n.computeBoundingBox(),Q.copy(n.boundingBox).applyMatrix4(h);let _;if(r)_=z*.5;else{let m=Math.max(i.near,Q.distanceToPoint(L.origin));_=Pt(i,m,c.resolution)}Q.expandByScalar(_),L.intersectsBox(Q)!==!1&&(r?Rt(this,e):zt(this,i,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(st),this.material.uniforms.resolution.value.set(st.z,st.w))}};var Z=class extends F{constructor(t=new R,e=new A({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};l();var E=K(ht());var lt=E.forwardRef(function({points:t,color:e=16777215,vertexColors:r,linewidth:i,lineWidth:o,segments:h,dashed:n,...c},p){var _,m;let d=G(w=>w.size),M=E.useMemo(()=>h?new F:new Z,[h]),[S]=E.useState(()=>new A),I=(r==null||(_=r[0])==null?void 0:_.length)===4?4:3,N=E.useMemo(()=>{let w=h?new U:new R,tt=t.map(a=>{let T=Array.isArray(a);return a instanceof x||a instanceof D?[a.x,a.y,a.z]:a instanceof W?[a.x,a.y,0]:T&&a.length===3?[a[0],a[1],a[2]]:T&&a.length===2?[a[0],a[1],0]:a});if(w.setPositions(tt.flat()),r){e=16777215;let a=r.map(T=>T instanceof gt?T.toArray():T);w.setColors(a.flat(),I)}return w},[t,h,r,I]);return E.useLayoutEffect(()=>{M.computeLineDistances()},[t,M]),E.useLayoutEffect(()=>{n?S.defines.USE_DASH="":delete S.defines.USE_DASH,S.needsUpdate=!0},[n,S]),E.useEffect(()=>()=>{N.dispose(),S.dispose()},[N]),E.createElement("primitive",Y({object:M,ref:p},c),E.createElement("primitive",{object:N,attach:"geometry"}),E.createElement("primitive",Y({object:S,attach:"material",color:e,vertexColors:!!r,resolution:[d.width,d.height],linewidth:(m=i??o)!==null&&m!==void 0?m:1,dashed:n,transparent:I===4},c)))});l();var Me=Object.freeze({NONE:0,ROTATE:1,TRUCK:2,SCREEN_PAN:4,OFFSET:8,DOLLY:16,ZOOM:32,TOUCH_ROTATE:64,TOUCH_TRUCK:128,TOUCH_SCREEN_PAN:256,TOUCH_OFFSET:512,TOUCH_DOLLY:1024,TOUCH_ZOOM:2048,TOUCH_DOLLY_TRUCK:4096,TOUCH_DOLLY_SCREEN_PAN:8192,TOUCH_DOLLY_OFFSET:16384,TOUCH_DOLLY_ROTATE:32768,TOUCH_ZOOM_TRUCK:65536,TOUCH_ZOOM_OFFSET:131072,TOUCH_ZOOM_SCREEN_PAN:262144,TOUCH_ZOOM_ROTATE:524288});var De=Math.PI*2,Pe=Math.PI/2;var be=Math.PI/180;var we=1/8,Re=/Mac/.test(globalThis?.navigator?.platform);var b=K(ht(),1);var bt={ports:[[0,51],[55,25],[78,17],[104,1],[139,36],[31,30],[18,-34],[37,55],[2,49],[4,6],[77,28],[114,22],[29,41],[-8,33],[100,13],[72,19],[47,-19],[-46,-23]],routes:[[0,1],[0,10],[1,2],[1,6],[1,3],[2,3],[10,11],[11,4],[5,1],[0,9],[9,6],[7,4],[2,4],[8,7],[0,13],[6,16],[7,10],[3,16],[5,6],[9,5],[3,4],[12,2],[13,9],[0,17],[14,15],[8,12],[15,6]]};var f=K(ct(),1),{ports:Bt,routes:Ht}=bt,B=Math.PI/180;function It([s,t]){return new x(Math.cos(s*B)*Math.cos(t*B),Math.sin(t*B),-Math.sin(s*B)*Math.cos(t*B))}var H=Bt.map(It),$=Ht.map(([s,t])=>Array.from({length:81},(e,r)=>H[s].clone().lerp(H[t],r/80).normalize().multiplyScalar(1.003+Math.sin(r/80*Math.PI)*.19*H[s].distanceTo(H[t]))));function Nt({ready:s}){let t=vt(Tt,"/atlas-one/earth.webp"),e=(0,b.useRef)(null),r=(0,b.useRef)(null),i=(0,b.useRef)(null),o=(0,b.useMemo)(()=>new ut,[]),h=G(c=>c.viewport.width),n=G(c=>c.gl);return(0,b.useEffect)(()=>(t.colorSpace=pt,t.anisotropy=4,t.needsUpdate=!0,s(),()=>{n.renderLists.dispose()}),[n,t,s]),Ct(({clock:c,pointer:p})=>{let _=c.elapsedTime;e.current.rotation.order="XYZ",e.current.rotation.x+=(.418-p.y*.13-e.current.rotation.x)*.045,e.current.rotation.y+=(-140*B+.085*Math.sin(_*.09)+p.x*.15-e.current.rotation.y)*.05,$.forEach((m,d)=>{let M=(_/(4+d%6)+d*.31)%1*80,S=Math.floor(M);o.position.copy(m[S]).lerp(m[S+1],M-S),o.scale.setScalar(d%3===0?.008:.006),o.updateMatrix(),r.current.setMatrixAt(d,o.matrix)}),H.forEach((m,d)=>{o.position.copy(m).multiplyScalar(1.005),o.lookAt(0,0,0),o.scale.setScalar(.012+.02*((_*.62+d*.34)%1)),o.updateMatrix(),i.current.setMatrixAt(d,o.matrix),o.scale.setScalar(.009),o.updateMatrix(),r.current.setMatrixAt(d+$.length,o.matrix)}),r.current.instanceMatrix.needsUpdate=!0,i.current.instanceMatrix.needsUpdate=!0}),(0,f.jsxs)("group",{scale:h*.372,ref:e,rotation:[.418,-140*B,0],children:[(0,f.jsxs)("mesh",{children:[(0,f.jsx)("sphereGeometry",{args:[1,112,72]}),(0,f.jsx)("meshBasicMaterial",{map:t,toneMapped:!1})]}),(0,f.jsxs)("mesh",{children:[(0,f.jsx)("sphereGeometry",{args:[1.002,96,64]}),(0,f.jsx)("shaderMaterial",{transparent:!0,blending:dt,depthWrite:!1,vertexShader:"varying float glow;void main(){vec3 n=normalize(normalMatrix*normal);glow=pow(1.-max(0.,n.z),3.1);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float glow; void main(){gl_FragColor=vec4(.22,.62,1.,glow);}"})]}),$.map((c,p)=>(0,f.jsx)(lt,{points:c,lineWidth:1.35,color:p%3?"#24f8cc":"#61caff",transparent:!0,opacity:.87},p)),(0,f.jsxs)("instancedMesh",{args:[void 0,void 0,$.length+H.length],ref:r,frustumCulled:!1,children:[(0,f.jsx)("sphereGeometry",{args:[1,10,8]}),(0,f.jsx)("meshBasicMaterial",{color:"#dffffb"})]}),(0,f.jsxs)("instancedMesh",{args:[void 0,void 0,H.length],ref:i,frustumCulled:!1,children:[(0,f.jsx)("ringGeometry",{args:[.85,1,28]}),(0,f.jsx)("meshBasicMaterial",{transparent:!0,depthWrite:!1,side:mt,color:"#00ffb7",opacity:.92})]})]})}function kt({ready:s,visible:t}){return(0,f.jsx)(Lt,{frameloop:t?"always":"never",orthographic:!0,camera:{position:[0,0,1500],near:.1,far:3e3,zoom:1},dpr:[1,1.35],gl:{alpha:!0,antialias:!0,powerPreference:"low-power"},children:(0,f.jsx)(Nt,{ready:s})})}export{kt as default};
/*! Bundled license information:

camera-controls/dist/camera-controls.module.js:
  (*!
   * camera-controls
   * https://github.com/yomotsu/camera-controls
   * (c) 2017 @yomotsu
   * Released under the MIT License.
   *)
*/
