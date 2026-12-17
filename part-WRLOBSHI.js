import{b as Y,d as O,k as U,l as v,o as $,p as P,r as k,s as D}from"./part-QKGHGOOO.js";import{w as E}from"./part-DNBMYA6B.js";import{f as s}from"./part-QPRNXGHT.js";s();s();s();s();function g(t,e,n=!1){if(n)return e===1?"float":`vec${e}`;switch(t){case"uint8":case"uint16":case"uint32":return e===1?"uint":`uvec${e}`;case"sint8":case"sint16":case"sint32":return e===1?"int":`ivec${e}`;default:return e===1?"float":`vec${e}`}}function N(t,e,n=!1){let r;if(n)switch(t){case"uint8":r="unorm8";break;case"sint8":r="snorm8";break;case"uint16":r="unorm16";break;case"sint16":r="snorm16";break;case"float32":r="float32";break;default:throw new Error(`Unsupported normalized vertex format for ${t}`)}else r=t;return e===1?r:e===3&&!r.startsWith("float32")&&!r.endsWith("32")?`${r}x3-webgl`:`${r}x${e}`}function y(t){switch(t[0]){case"u":return"0u";case"s":return"0";default:return"0."}}function V(t,e){switch(t){case"uint8":case"uint16":case"uint32":return`${Math.trunc(e)}u`;case"sint8":case"sint16":case"sint32":return`${Math.trunc(e)}`;default:return Number.isInteger(e)?`${e}.0`:`${e}`}}function G(t){switch(t){case"uint8":return"r8uint";case"sint8":return"r8sint";case"uint16":return"r16uint";case"sint16":return"r16sint";case"uint32":return"r32uint";case"sint32":return"r32sint";case"float32":return"r32float";default:throw new Error(`Unsupported WebGL gather texture format for ${t}`)}}function X(t){switch(t){case"uint32":return"usampler2D";case"sint32":return"isampler2D";case"float32":return"sampler2D";default:throw new Error(`Unsupported WebGL gather sampler type for ${t}`)}}var K="GPGPU Operation Counts",Q="Transform Runs",ee=new Y;function x({module:t,elementWise:e=!1,expression:n,inputs:r,output:i,operationType:a=i.type,outputBuffer:u}){let f=u.device,o=b("result",i.type,i.size,i.normalized),l=[t,o],p=[],m={},c=g(i.type,1,i.normalized),_=g(a,1,i.normalized),w="",S=null,C={TYPE:_,RESULT_LEN:i.size.toString()},R=te(r);for(let[d,T]of R)l.push(A(d,T.type,T.size,T.normalized,a)),p.push(F(d,T)),T instanceof P?m[d]=T.buffer:(S=S||$.createOrReuse(f,u.byteLength),m[d]=S),w+=`TYPE ${d}[${T.size}]; get_${d}(${d});
`,C[`${d.toUpperCase()}_LEN`]=T.size.toString();let L="";if(n)for(let d=0;d<i.size;d++)L+=`result[${d}]=${n(d)};
`;else if(e)for(let d=0;d<i.size;d++){let T=y(_),Z=R.map(([W,J])=>d<J.size?`${W}[${d}]`:T);L+=`result[${d}]=${t.name}(${Z.join(", ")});
`}else L=`${t.name}(${R.map(([d])=>d).join(", ")}, result);`;let j=`#version 300 es

void main() {
${w}
${c} result[${i.size}];
${L}
set_result(result);
}
  `,H=new v(f,{vs:j,shaderAssembler:ee,defines:C,modules:l,bufferLayout:p,vertexCount:1,instanceCount:i.length,attributes:m,feedbackBufferMode:"interleaved",outputs:o.varyings});f.statsManager.getStats(K).get(Q).incrementCount(),H.run({inputBuffers:m,outputBuffers:{[o.varyings[0]]:i.offset===0?u:{buffer:u,byteOffset:i.offset,byteLength:i.byteLength}}}),S&&$.recycle(S)}function te(t){return Array.isArray(t)?t.map((e,n)=>[`x${n}`,e]):Object.entries(t)}function A(t,e,n,r=!1,i=e){let a="",u="";for(let o=0;o<n;o+=4){let l=Math.min(n-o,4),p=g(e,l,r);a+=`in ${p} a${t}_${o};
`;for(let m=0;m<l;m++){let c=`a${t}_${o}`;l>1&&(c=`${c}[${m}]`),(r||e!==i)&&(c=`TYPE(${c})`),u+=`v[${o+m}]=${c};
`}}let f=`
${a}
void get_${t}(out TYPE v[${n}]) {
  ${u}
}
`;return{name:t,vs:f}}function F(t,e){let n={name:t,stepMode:e.isConstant?"vertex":"instance",byteStride:e.stride,attributes:[]};for(let r=0;r<e.size;r+=4){let i=Math.min(e.size-r,4);n.attributes.push({attribute:`a${t}_${r}`,format:N(e.type,i,e.normalized),byteOffset:e.offset+e.ValueType.BYTES_PER_ELEMENT*r})}return n}function b(t,e,n,r=!1){let i=[],a=g(e,1,r),u="",f="";for(let o=0;o<n;o+=4){let l=Math.min(n-o,4),p=g(e,l,r);i.push(`${t}_${o}`),u+=`flat out ${p} ${t}_${o};
`;let m=Array.from({length:l},(c,_)=>o+_);f+=`${t}_${o} = ${p}(${m.map(c=>`v[${c}]`).join(",")});
`}return{name:t,varyings:i,vs:`
${u}
void set_${t}(in ${a} v[${n}]) {
  ${f}
}
`}}var re=`TYPE arithmetic_add(TYPE x, TYPE y) {
  return x + y;
}

TYPE arithmetic_subtract(TYPE x, TYPE y) {
  return x - y;
}

TYPE arithmetic_multiply(TYPE x, TYPE y) {
  return x * y;
}

TYPE arithmetic_divide(TYPE x, TYPE y) {
  return x / y;
}

float arithmetic_tan(float x) {
  return tan_fp32(x);
}
`,M=({inputs:t,output:e,target:n})=>{let r=e.type,i=g(r,1,e.normalized),a=y(i),u=t.namedInputs;return x({module:{name:"arithmetic",dependencies:[O],vs:re},inputs:u,output:e,operationType:r,outputBuffer:n,expression:f=>D(t.expression,{operations:k,inputs:u,laneIndex:f,formatInput:o=>`${o}[${f}]`,formatOutOfBoundsInput:o=>u[o].size===1?`${o}[0]`:a,formatLiteral:o=>{let l=Array.isArray(o)?o[f]??0:o;return`${i}(${V(r,l)})`},formatCall:(o,l)=>`${o}(${l.join(", ")})`})}),{success:!0}};s();var ne="GPGPU Operation Counts",ie="Transform Runs",oe=({inputs:t,output:e,target:n})=>{let{sourceValues:r}=t,i=n.device;if(r.length===0){let m=new e.ValueType(e.length*e.size);return n.write(m),{success:!0,value:m}}if(r.isConstant){let m=r.value,c=new e.ValueType(e.length*e.size);for(let _=0;_<e.length;_++){let w=m[_];c[_*2]=w,c[_*2+1]=w}return n.write(c),{success:!0,value:c}}let a=i.createTexture({width:1,height:e.length,format:"rg32float",usage:E.RENDER|E.COPY_SRC|E.COPY_DST}),u=i.createFramebuffer({colorAttachments:[a]}),f=`#version 300 es

flat out float extent_value;

void main() {
  float sourceValues[SOURCE_VALUES_LEN];
  get_sourceValues(sourceValues);
  extent_value = sourceValues[gl_VertexID];

  float y = (float(gl_VertexID) + 0.5) / float(CHANNEL_COUNT) * 2.0 - 1.0;
  gl_Position = vec4(0.0, y, 0.0, 1.0);
  gl_PointSize = 1.0;
}
  `,o=`#version 300 es

precision highp float;

flat in float extent_value;
out vec2 fragColor;

void main() {
  fragColor = vec2(-extent_value, extent_value);
}
  `,l=new U(i,{vs:f,fs:o,topology:"point-list",parameters:{depthCompare:"always",blend:!0,blendColorSrcFactor:"one",blendColorDstFactor:"one",blendColorOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",blendAlphaOperation:"max"},modules:[A("sourceValues",r.type,r.size,r.normalized)],defines:{TYPE:"float",SOURCE_VALUES_LEN:r.size.toString(),CHANNEL_COUNT:e.length.toString()},attributes:{sourceValues:r.buffer},bufferLayout:[F("sourceValues",r)],instanceCount:r.length,vertexCount:e.length,disableWarnings:!0}),p=$.createOrReuse(i,e.byteLength);try{let m=i.beginRenderPass({framebuffer:u,parameters:{viewport:[0,0,1,e.length]},clearColor:[-q,-q,0,0],clearDepth:!1,clearStencil:!1});i.statsManager.getStats(ne).get(ie).incrementCount(),l.draw(m),m.end();let c=i.createCommandEncoder();return c.copyTextureToBuffer({sourceTexture:a,width:1,height:e.length,destinationBuffer:p,byteOffset:0,bytesPerRow:8}),i.submit(c.finish()),M({device:i,inputs:{expression:{kind:"call",op:"multiply",args:[{kind:"input",name:"x"},{kind:"literal",value:[-1,1]}]},namedInputs:{x:new P({buffer:p,size:2,type:"float32",length:e.length})}},output:e,target:n})}finally{l.destroy(),$.recycle(p),u.destroy(),a.destroy()}},q=3e38;s();var se=({inputs:t,output:e,target:n})=>{let r=t.map((o,l)=>[`x${l}`,o]);ae(n.device.limits.maxVertexAttributes,r),ue(n.device.limits.maxInterStageShaderVariables,e);let i=r.map(([o,l])=>`in TYPE ${o}[${l.size}]`).join(", "),a=0,u=r.map(([o,l])=>{let p=Array.from({length:l.size},(m,c)=>`  result[${a+c}] = ${o}[${c}];`).join(`
`);return a+=l.size,p}).join(`
`),f=`void interleave(${i}, out TYPE result[RESULT_LEN]) {
${u}
}
`;return x({module:{name:"interleave",vs:f},inputs:t,output:e,outputBuffer:n}),{success:!0}};function ae(t,e){let n=e.reduce((r,[,i])=>r+Math.ceil(i.size/4),0);if(n>t)throw new Error(`interleave() requires ${n} vertex attributes, exceeding device limit ${t}`)}function ue(t,e){if(e.size>t)throw new Error(`interleave() output size ${e.size} exceeds device inter-stage component limit ${t}`)}s();function fe(){let t=new Uint16Array([255]);return new Uint8Array(t.buffer)[0]>0}var le=`#define LE ${fe()?1:0}
const uint F32_NAN = 0xffffffffu;
const uint F32_INF = 0x7f800000u;

// Find first set bit using binary search
// https://en.wikipedia.org/wiki/Find_first_set#CLZ
int countLeadingZeros(uint a) {
  if (a == 0u) return 32;
  int n = 0;
  if ((a & 0xffff0000u) == 0u) { n += 16; a = a << 16; }
  if ((a & 0xff000000u) == 0u) { n += 8;  a = a << 8;  }
  if ((a & 0xf0000000u) == 0u) { n += 4;  a = a << 4;  }
  if ((a & 0xc0000000u) == 0u) { n += 2;  a = a << 2;  }
  if ((a & 0x80000000u) == 0u) return n + 1;
  return n;
}

uint roundShiftRight(uint value, int shift) {
  if (shift <= 0) {
    return value << (-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  uint truncated = value >> shift;
  uint halfShift = 1u << (shift - 1);
  uint remainder = value & ((1u << shift) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

uint makeFloat_(uint sign, int exponent, uint mantissa) {
  return (sign << 31) | (uint(exponent + 127) << 23) | (mantissa & 0x7fffffu);
}

/**
 * Assemble a float32 in bit representation according to IEEE 754
 * https://en.wikipedia.org/wiki/Single-precision_floating-point_format
 */
uint makeFloat(uint sign, int exponent, uint significand) {
  if (significand == 0u) {
    return sign << 31;
  }

  // Remove any extra leading zeros for better precision
  int lead_zeros = countLeadingZeros(significand);
  // Significand is encoded as 1.fraction
  int normalizedExponent = exponent + 31 - lead_zeros;

  if (normalizedExponent > 127) {
    return (sign << 31) | F32_INF;
  }

  uint mantissa;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - lead_zeros);
    if (mantissa >= 0x1000000u) {
      mantissa >>= 1;
      normalizedExponent++;
      if (normalizedExponent > 127) {
        return (sign << 31) | F32_INF;
      }
    }
    return makeFloat_(sign, normalizedExponent, mantissa);
  }

  int subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31) | (1u << 23);
  }
  return (sign << 31) | mantissa;
}

/**
 * Parse 8-byte memory as a float64 number according to IEEE 754
 * https://en.wikipedia.org/wiki/Double-precision_floating-point_format
 * Returns 8-byte memory as 2 float32 numbers, consisting of
 * high part: fround(d)
 * low part: d - fround(d)
 */
uvec2 parseAsDouble(uvec2 d) {
  #if LE
  d = d.yx; // to big endian
  #endif

  uint sign = (d[0] >> 31) & 1u; // first bit
  uint exponentBits = (d[0] >> 20) & 0x7ffu;
  int exponent = int(exponentBits) - 1023; // next 11 bits
  uint fractionHigh = d[0] & 0xfffffu;
  uint fractionLow = d[1];

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return uvec2((sign << 31) | F32_INF, F32_NAN);
    }
    return uvec2(F32_NAN);
  }
  
  if (exponentBits == 0u) {
    // All float64 subnormals are too small to survive a float32 split.
    return uvec2(sign << 31);
  }

  if (exponent > 127) {
    return uvec2((sign << 31) | F32_INF, ((1u - sign) << 31) | F32_INF);
  }

  uint hi_part;
  uint low_part;

  // float64 significand has 52 bits
  // float32 significand has 23 bits
  // The significand of the high part is the significand of the double, trimmed
  uint f_hi = 0x800000u | (fractionHigh << 3) | (fractionLow >> 29);
  uint f_low = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    // For tiny normals, the top 24 significand bits still contribute to the float32
    // high part, but they land in the float32 subnormal range.
    hi_part = makeFloat(sign, exponent - 23, f_hi);

    // The residual keeps the remaining 29 significand bits at the original double scale.
    low_part = makeFloat(sign, exponent - 52, f_low);
    return uvec2(hi_part, low_part);
  }

  bool roundUp = f_low > 0x10000000u || (f_low == 0x10000000u && (f_hi & 1u) == 1u);

  uint f_rounded = f_hi + (roundUp ? 1u : 0u);
  int exponent_hi = exponent;
  if (f_rounded == 0x1000000u) {
    f_rounded = 0x800000u;
    exponent_hi++;
  }

  if (exponent_hi > 127) {
    // Overflows float32 limit
    hi_part = (sign << 31) | F32_INF;
    low_part = ((1u - sign) << 31) | F32_INF;
    return uvec2(hi_part, low_part);
  }
  
  hi_part = makeFloat_(sign, exponent_hi, f_rounded);

  int remainder = int(f_low);
  uint sign_low = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    sign_low = 1u - sign;
    remainder = -remainder;
  }
  low_part = makeFloat(sign_low, exponent - 52, uint(remainder));

  return uvec2(hi_part, low_part);
}

void fround(in uint x[X_LEN], out float result[X_LEN]) {
  int n = X_LEN / 2;
  for (int i = 0; i < n; i++) {
    uvec2 f = parseAsDouble(uvec2(x[i * 2], x[i * 2 + 1]));
    result[i] = uintBitsToFloat(f.x);
    result[i + n] = uintBitsToFloat(f.y);
  }
}
`,ce=({inputs:t,output:e,target:n})=>(x({module:{name:"fround",vs:le},inputs:t,output:e,operationType:"uint32",outputBuffer:n}),{success:!0});s();s();function z(t,e,n){let r=X(n),i=g(e,1),a=Array.from({length:t.size},(u,f)=>`  v[${f}] = ${i}(texelFetch(source_values_texture, ivec2(${f}, rowIndex), 0).r);`).join(`
`);return{name:"source_values_texture",vs:`
uniform highp ${r} source_values_texture;
void read_source_values(int rowIndex, out TYPE v[${t.size}]) {
${a}
}
`}}function I(t,e,n){let r=n.createTexture({width:Math.max(t.size,1),height:t.length,format:G(e),usage:E.SAMPLE|E.COPY_DST});if(t.length===0)return r;let i=n.createCommandEncoder();return i.copyBufferToTexture({sourceBuffer:t.buffer,destinationTexture:r,byteOffset:t.offset,bytesPerRow:t.stride,rowsPerImage:t.length,size:[t.size,t.length,1]}),n.submit(i.finish()),r}var me=async({inputs:t,output:e,target:n})=>{let{ids:r,sourceValues:i}=t,a=n.device,u=b("result",e.type,e.size),f=g(r.type,1),o=g(e.type,1),l=e.type,p=I(i,l,a),m=`#version 300 es

void main() {
  INDEX_TYPE ids[1];
  get_ids(ids);
  TYPE result[${e.size}];
  gather(ids, result);
  set_result(result);
}
  `,c=new v(a,{vs:m,defines:{INDEX_TYPE:f,TYPE:o,RESULT_LEN:e.size.toString(),SOURCE_VALUES_ROWS:i.length.toString()},modules:[de(r,f),z(i,e.type,l),ge(e.type),u],bindings:{source_values_texture:p},bufferLayout:[pe(r)],vertexCount:1,instanceCount:e.length,feedbackBufferMode:"interleaved",outputs:u.varyings});try{return c.run({inputBuffers:{ids:r.buffer},outputBuffers:{[u.varyings[0]]:n}}),{success:!0}}finally{c.destroy(),p.destroy()}};function de(t,e){let n=g(t.type,1),r="aids_0";return t.type!==xe(e)&&(r=`${e}(${r})`),{name:"ids",vs:`
in ${n} aids_0;
void get_ids(out INDEX_TYPE v[1]) {
  v[0] = ${r};
}
`}}function pe(t){return{name:"ids",stepMode:t.isConstant?"vertex":"instance",byteStride:t.stride,attributes:[{attribute:"aids_0",format:N(t.type,1,t.normalized),byteOffset:t.offset}]}}function ge(t){return{name:"gather",vs:`
void zero_result(out TYPE result[RESULT_LEN]) {
  for (int i = 0; i < RESULT_LEN; i++) {
    result[i] = ${y(t)};
  }
}

void gather(in INDEX_TYPE ids[1], out TYPE result[RESULT_LEN]) {
  int sourceIndex = int(ids[0]);
  if (sourceIndex < 0 || sourceIndex >= SOURCE_VALUES_ROWS) {
    zero_result(result);
    return;
  }
  read_source_values(sourceIndex, result);
}
`}}function xe(t){switch(t){case"uint":return"uint32";case"int":return"sint32";default:return"float32"}}s();var he=`void row_dot(in TYPE x[X_LEN], in TYPE y[Y_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(y[i]);
  }
  result[0] = sum;
}
`,_e=({inputs:t,output:e,target:n})=>(x({module:{name:"row_dot",vs:he},inputs:t,output:e,operationType:"float32",outputBuffer:n}),{success:!0});s();var Te=`void equalAll(in TYPE x[X_LEN], in TYPE y[Y_LEN], out uint result[1]) {
  uint allEqual = uint(1);
  for (int i = 0; i < X_LEN; i++) {
    if (x[i] != y[i]) {
      allEqual = uint(0);
      break;
    }
  }
  result[0] = allEqual;
}
`,ve=({inputs:t,output:e,target:n})=>(x({module:{name:"equalAll",vs:Te},inputs:t,output:e,operationType:e.type==="uint32"?t.x.type:e.type,outputBuffer:n}),{success:!0});s();var ye=`void row_length(in TYPE x[X_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(x[i]);
  }
  result[0] = sqrt(sum);
}
`,Ee=({inputs:t,output:e,target:n})=>(x({module:{name:"row_length",vs:ye},inputs:t,output:e,operationType:"float32",outputBuffer:n}),{success:!0});s();var be=async({inputs:t,output:e,target:n})=>{let{segments:r}=t,i=n.device,a=b("result",e.type,e.size),u=r.type,f=I(r,u,i),o=new v(i,{vs:`#version 300 es

void main() {
  TYPE result[RESULT_LEN];
  segmentedMap(result);
  set_result(result);
}
`,defines:{TYPE:"uint",RESULT_LEN:e.size.toString(),SEGMENTS_LENGTH:r.length.toString()},modules:[z(r,e.type,u),$e(),a],bindings:{source_values_texture:f},vertexCount:1,instanceCount:e.length,feedbackBufferMode:"interleaved",outputs:a.varyings});try{return o.run({outputBuffers:{[a.varyings[0]]:n}}),{success:!0}}finally{o.destroy(),f.destroy()}};function $e(){return{name:"segmentedMap",vs:`
uint read_segment_start(int segmentIndex) {
  TYPE value[1];
  read_source_values(segmentIndex, value);
  return uint(value[0]);
}

void segmentedMap(out TYPE result[RESULT_LEN]) {
  uint vertexIndex = uint(gl_InstanceID);
  int low = 0;
  int high = SEGMENTS_LENGTH;

  while (low < high) {
    int mid = low + (high - low) / 2;
    uint midStart = read_segment_start(mid);
    if (midStart <= vertexIndex) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  uint segmentIndex = uint(max(low - 1, 0));
  uint segmentStart = read_segment_start(int(segmentIndex));
  result[0] = segmentIndex;
  result[1] = vertexIndex - segmentStart;
}
`}}s();var we=async({inputs:t,output:e,target:n})=>{let r=g(e.type,1,e.normalized),i=y(r);return x({module:{name:"select",vs:""},inputs:t,output:e,operationType:e.type,outputBuffer:n,expression:a=>{let u=B("condition",t.condition,a,i),f=B("whenTrue",t.whenTrue,a,i),o=B("whenFalse",t.whenFalse,a,i);return`(${u} != ${i} ? ${f} : ${o})`}}),{success:!0}};function B(t,e,n,r){return n<e.size?`${t}[${n}]`:e.size===1?`${t}[0]`:r}s();var Se=({inputs:t,output:e,target:n})=>{let r=b("result",e.type,e.size),i=new v(n.device,{vs:`#version 300 es

void main() {
  int result[1];
  result[0] = START + gl_InstanceID * STEP;
  set_result(result);
}
`,defines:{START:t.start.toString(),STEP:t.step.toString()},modules:[r],vertexCount:1,instanceCount:e.length,feedbackBufferMode:"interleaved",outputs:r.varyings});try{return i.run({outputBuffers:{[r.varyings[0]]:n}}),{success:!0}}finally{i.destroy()}};s();var Le=({inputs:t,output:e,target:n})=>{let{columns:r}=t;return x({module:{name:"swizzle",vs:"// swizzle expression handled inline"},expression:i=>`x[${r[i]}]`,inputs:{x:t.x},output:e,outputBuffer:n}),{success:!0}};export{M as arithmetic,_e as dot,ve as equalAll,oe as extent,ce as fround,me as gather,se as interleave,Ee as length,be as segmentedMap,we as select,Se as sequence,Le as swizzle};
