import{c as V,d as k,m as E,o as M,p as O,r as F,s as Y}from"./part-QKGHGOOO.js";import{f as l}from"./part-QPRNXGHT.js";l();l();l();l();function _(e,t){let r=q(t),n=Math.max(1,Math.ceil(e)),o=Math.min(n,r),a=Math.min(Math.ceil(n/o),r),s=Math.ceil(n/o/a);if(s>r)throw new Error(`WebGPU dispatch requires ${n} workgroups, exceeding the 3D dispatch limit of ${r} per dimension`);return{x:o,y:a,z:s}}function z(e,t="workgroupId"){return`((${t}.z * ${e.y}u + ${t}.y) * ${e.x}u + ${t}.x)`}function I(e,t,r="workgroupId",n="localId"){return`(${z(e,r)} * ${t}u + ${n}.x)`}function q(e){return Number.isFinite(e)&&e>0?Math.floor(e):65535}l();function v(e,t){switch(e){case"u32":return`${t}u`;case"f32":return Number.isInteger(t)?`${t}.0`:`${t}`;default:return`${t}`}}function D(e,t){switch(e){case"uint32":return v("u32",Math.trunc(t));case"sint32":return`${Math.trunc(t)}`;case"float32":return v("f32",t);default:throw new Error(`WebGPU operations only support 32-bit output types, got ${e}`)}}function P(e){switch(e){case"uint32":return"0u";case"sint32":return"0";case"float32":return"0.0";default:throw new Error(`WebGPU operations only support 32-bit output types, got ${e}`)}}function d(e){switch(e){case"uint32":return"u32";case"sint32":return"i32";case"float32":return"f32";default:throw new Error(`WebGPU operations only support 32-bit storage types, got ${e}`)}}var G=64,X="GPGPU Operation Counts",K="Computation Runs",H=new V;function x({module:e,elementWise:t=!1,expression:r,inputs:n,output:o,operationType:a=o.type,outputBuffer:s}){if(!e.source)throw new Error(`WebGPU computation ${e.name} requires WGSL source`);let f=ne(n),i=f.map(([m,y])=>({name:m,input:y})),u=i.filter(({input:m})=>!m.isConstant).map((m,y)=>({...m,index:y})),c=d(a),p=d(o.type),h={TYPE:c,RESULT_LEN:o.size.toString()},w=_(Math.ceil(o.length/G),s.device.limits.maxComputeWorkgroupsPerDimension);for(let[m,y]of f)h[`${m.toUpperCase()}_LEN`]=y.size.toString();let T=`
${ie(e.source,h)}
${u.map(({name:m,input:y,index:Z})=>J(m,y,Z)).join(`
`)}
${i.map(({name:m,input:y})=>Q(m,y,a)).join(`
`)}
${ee(o,u.length)}
${te(o)}

@compute @workgroup_size(${G}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${I(w,G)};
  if (rowIndex >= ${o.length}u) {
    return;
  }

${i.map(({name:m})=>`  let ${m} = read_${m}(rowIndex);`).join(`
`)}
  var result: array<${p}, ${o.size}>;
${re(e.name,f,o,t,r)}
  write_result(rowIndex, result);
}
`,S=new E(s.device,{source:T,modules:e.dependencies,shaderAssembler:H,shaderLayout:{bindings:[...u.map(({name:m},y)=>({name:m,type:"storage",group:0,location:y})),{name:"result",type:"storage",group:0,location:u.length}]}}),B=Object.fromEntries(u.map(({name:m,input:y})=>[m,y.buffer]));B.result=s,S.setBindings(B);let A=s.device.beginComputePass({});s.device.statsManager.getStats(X).get(K).incrementCount(),S.dispatch(A,w.x,w.y,w.z),A.end(),s.device.submit(),S.destroy()}function J(e,t,r){if(t.isConstant)return"";let n=d(t.type);return`@group(0) @binding(${r}) var<storage, read> ${e}: array<${n}>;`}function Q(e,t,r){let n=d(r),o=t.type===r?"":n,a=t.stride/t.ValueType.BYTES_PER_ELEMENT,s=t.offset/t.ValueType.BYTES_PER_ELEMENT;return t.isConstant?`fn read_${e}(_rowIndex: u32) -> array<${n}, ${t.size}> {
  return array<${n}, ${t.size}>(${oe(t,o)});
}`:`fn read_${e}(rowIndex: u32) -> array<${n}, ${t.size}> {
  var value: array<${n}, ${t.size}>;
  let rowOffset = ${s}u + rowIndex * ${a}u;
${Array.from({length:t.size},(f,i)=>o?`  value[${i}] = ${o}(${e}[rowOffset + ${i}u]);`:`  value[${i}] = ${e}[rowOffset + ${i}u];`).join(`
`)}
  return value;
}`}function ee(e,t){let r=d(e.type);return`@group(0) @binding(${t}) var<storage, read_write> result: array<${r}>;`}function te(e){let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,r=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${d(e.type)}, ${e.size}>) {
  let rowOffset = ${r}u + rowIndex * ${t}u;
${Array.from({length:e.size},(o,a)=>`  result[rowOffset + ${a}u] = value[${a}];`).join(`
`)}
}`}function re(e,t,r,n,o){let a="";if(o)for(let s=0;s<r.size;s++)a+=`  result[${s}] = ${o(s)};
`;else if(n){let s=P(r.type),f=d(r.type);for(let i=0;i<r.size;i++){let u=t.map(([c,p])=>i<p.size?d(p.type)===f?`${c}[${i}]`:`${f}(${c}[${i}])`:s);a+=`  result[${i}] = ${e}(${u.join(", ")});
`}}else a+=`result = ${e}(${t.map(([s])=>s).join(", ")});`;return a.trimEnd()}function ne(e){return Array.isArray(e)?e.map((t,r)=>[`x${r}`,t]):Object.entries(e)}function oe(e,t){let r=e.value;if(!r)throw new Error(`Constant input ${e} is missing CPU values`);return Array.from({length:e.size},(n,o)=>v(t,r[o]??0)).join(", ")}function ie(e,t){for(let r in t)e=e.replaceAll(`{${r}}`,t[r]);return e}var se=`fn arithmetic_add(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x + y;
}

fn arithmetic_subtract(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x - y;
}

fn arithmetic_multiply(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x * y;
}

fn arithmetic_divide(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x / y;
}

fn arithmetic_tan(x: f32) -> f32 {
  return tan_fp32(x);
}
`,ae=({inputs:e,output:t,target:r})=>{let n=t.type,o=d(n),a=P(n),s=e.namedInputs;return x({module:{name:"arithmetic",source:se,dependencies:[k]},inputs:s,output:t,operationType:n,outputBuffer:r,expression:f=>Y(e.expression,{operations:F,inputs:s,laneIndex:f,formatInput:i=>`${i}[${f}]`,formatOutOfBoundsInput:i=>s[i].size===1?`${i}[0]`:a,formatLiteral:i=>{let u=Array.isArray(i)?i[f]??0:i;return`${o}(${D(n,u)})`},formatCall:(i,u)=>`${i}(${u.join(", ")})`})}),{success:!0}};l();var ue=`fn row_dot(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(y[i]);
  }
  return array<f32, 1>(sum);
}
`,ce=({inputs:e,output:t,target:r})=>(x({module:{name:"row_dot",source:ue},inputs:e,output:t,operationType:"float32",outputBuffer:r}),{success:!0});l();var le=`fn equalAll(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<u32, 1> {
  var allEqual = 1u;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    if (x[i] != y[i]) {
      allEqual = 0u;
      break;
    }
  }
  return array<u32, 1>(allEqual);
}
`,fe=({inputs:e,output:t,target:r})=>(x({module:{name:"equalAll",source:le},inputs:e,output:t,operationType:e.x.type,outputBuffer:r}),{success:!0});l();l();var $=64;function b(e,t,r){let n=d(t.type);return`@group(0) @binding(${r}) var<storage, read> ${e}: array<${n}>;`}function U(e,t,r,n=e){let o=d(r);if(t.isConstant){let u=t.value;if(!u)throw new Error(`Constant input ${t} is missing CPU values`);return`fn read_${n}(_sourceIndex: u32) -> array<${o}, ${t.size}> {
  return array<${o}, ${t.size}>(${Array.from({length:t.size},(c,p)=>v(o,u[p]??0)).join(", ")});
}`}let a=t.stride/t.ValueType.BYTES_PER_ELEMENT,s=t.offset/t.ValueType.BYTES_PER_ELEMENT,i=d(t.type)===o?"":`${o}`;return`fn read_${n}(sourceIndex: u32) -> array<${o}, ${t.size}> {
  var value: array<${o}, ${t.size}>;
  let rowOffset = ${s}u + sourceIndex * ${a}u;
${Array.from({length:t.size},(u,c)=>i?`  value[${c}] = ${i}(${e}[rowOffset + ${c}u]);`:`  value[${c}] = ${e}[rowOffset + ${c}u];`).join(`
`)}
  return value;
}`}function R(e,t){return U("sourceValues",e,t,"source_values")}function L(e,t){let r=d(e.type);return`@group(0) @binding(${t}) var<storage, read_write> result: array<${r}>;`}function C(e){let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,r=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${d(e.type)}, ${e.size}>) {
  let rowOffset = ${r}u + rowIndex * ${t}u;
${Array.from({length:e.size},(o,a)=>`  result[rowOffset + ${a}u] = value[${a}];`).join(`
`)}
}`}function j(e,t){let r=P(e);return`fn zero_result() -> array<${d(e)}, ${t}> {
  var result: array<${d(e)}, ${t}>;
${Array.from({length:t},(n,o)=>`  result[${o}] = ${r};`).join(`
`)}
  return result;
}`}var de=({inputs:e,output:t,target:r})=>{let{sourceValues:n}=e;if(n.length===0){let i=new t.ValueType(t.length*t.size);return r.write(i),{success:!0,value:i}}if(n.isConstant){let i=n.value;if(!i)throw new Error(`Constant input ${n} is missing CPU values`);let u=new t.ValueType(t.length*t.size);for(let c=0;c<t.length;c++){let p=i[c];u[c*2]=p,u[c*2+1]=p}return r.write(u),{success:!0,value:u}}let o=[],a=n,s="raw",f=n.length;try{for(;;){let i=Math.ceil(f/$),u=t.length*i,c=i===1?r:M.createOrReuse(r.device,u*t.stride);if(i>1&&o.push(c),pe({input:a,inputMode:s,inputGroupCount:f,channelCount:t.length,outputType:t.type,outputBuffer:c,outputLength:u,outputStride:t.stride,outputOffset:t.offset}),i===1)break;a=new O({buffer:c,type:t.type,size:2,length:u}),s="partial",f=i}return{success:!0}}finally{for(let i of o)M.recycle(i)}};function pe({input:e,inputMode:t,inputGroupCount:r,channelCount:n,outputType:o,outputBuffer:a,outputLength:s,outputStride:f,outputOffset:i}){let u=d(o),c=_(s,a.device.limits.maxComputeWorkgroupsPerDimension),p=new O({buffer:a,type:o,size:2,length:s,stride:f,offset:i}),h=`
${e.isConstant?"":b("sourceValues",e,0)}
${R(e,o)}
${L(p,e.isConstant?0:1)}
${C(p)}
${me(t,o,n,r)}

var<workgroup> sharedMin: array<${u}, ${$}>;
var<workgroup> sharedMax: array<${u}, ${$}>;

@compute @workgroup_size(${$}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let outputRowIndex = ${z(c)};
  if (outputRowIndex >= ${s}u) {
    return;
  }

  let channelIndex = outputRowIndex % ${n}u;
  let outputGroupIndex = outputRowIndex / ${n}u;
  let inputGroupIndex = outputGroupIndex * ${$}u + localId.x;

  let result = extent_pass(channelIndex, inputGroupIndex);
  sharedMin[localId.x] = result[0];
  sharedMax[localId.x] = result[1];
  workgroupBarrier();

  var stride = ${Math.floor($/2)}u;
  loop {
    if (stride == 0u) {
      break;
    }
    if (localId.x < stride) {
      let compareIndex = localId.x + stride;
      if (sharedMin[compareIndex] < sharedMin[localId.x]) {
        sharedMin[localId.x] = sharedMin[compareIndex];
      }
      if (sharedMax[compareIndex] > sharedMax[localId.x]) {
        sharedMax[localId.x] = sharedMax[compareIndex];
      }
    }
    workgroupBarrier();
    stride = stride / 2u;
  }

  if (localId.x == 0u) {
    write_result(outputRowIndex, array<${u}, 2>(sharedMin[0], sharedMax[0]));
  }
}
`,w=new E(a.device,{source:h,shaderLayout:{bindings:[...e.isConstant?[]:[{name:"sourceValues",type:"storage",group:0,location:0}],{name:"result",type:"storage",group:0,location:e.isConstant?0:1}]}}),T={result:a};e.isConstant||(T.sourceValues=e.buffer),w.setBindings(T);let S=a.device.beginComputePass({});w.dispatch(S,c.x,c.y,c.z),S.end(),a.device.submit(),w.destroy()}function me(e,t,r,n){let o=d(t),[a,s]=ge(t);return e==="raw"?`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${o}, 2> {
  var result: array<${o}, 2>;
  result[0] = ${a};
  result[1] = ${s};

  if (inputGroupIndex < ${n}u) {
    let value = read_source_values(inputGroupIndex);
    result[0] = value[channelIndex];
    result[1] = value[channelIndex];
  }

  return result;
}`:`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${o}, 2> {
  var result: array<${o}, 2>;
  result[0] = ${a};
  result[1] = ${s};

  if (inputGroupIndex < ${n}u) {
    let rowIndex = inputGroupIndex * ${r}u + channelIndex;
    let value = read_source_values(rowIndex);
    result[0] = value[0];
    result[1] = value[1];
  }

  return result;
}`}function ge(e){switch(e){case"uint32":return["0xffffffffu","0u"];case"sint32":return["2147483647","-2147483648"];case"float32":return["3.402823e38","-3.402823e38"];default:throw new Error(`Unsupported WebGPU extent type for ${e}`)}}l();function xe(){let e=new Uint16Array([255]);return new Uint8Array(e.buffer)[0]>0}var $e=`const LE: bool = ${xe()?"true":"false"};
const F32_NAN: u32 = 0xffffffffu;
const F32_INF: u32 = 0x7f800000u;

fn roundShiftRight(value: u32, shift: i32) -> u32 {
  if (shift <= 0) {
    return value << u32(-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  let shiftU32 = u32(shift);
  let truncated = value >> shiftU32;
  let halfShift = 1u << u32(shift - 1);
  let remainder = value & ((1u << shiftU32) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

fn makeFloatImmediate(sign: u32, exponent: i32, mantissa: u32) -> u32 {
  return (sign << 31u) | (u32(exponent + 127) << 23u) | (mantissa & 0x7fffffu);
}

fn makeFloat(sign: u32, exponent: i32, significand: u32) -> u32 {
  if (significand == 0u) {
    return sign << 31u;
  }

  let leadingZeros = i32(countLeadingZeros(significand));
  var normalizedExponent = exponent + 31 - leadingZeros;

  if (normalizedExponent > 127) {
    return (sign << 31u) | F32_INF;
  }

  var mantissa: u32;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - leadingZeros);
    if (mantissa >= 0x1000000u) {
      mantissa = mantissa >> 1u;
      normalizedExponent += 1;
      if (normalizedExponent > 127) {
        return (sign << 31u) | F32_INF;
      }
    }
    return makeFloatImmediate(sign, normalizedExponent, mantissa);
  }

  let subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31u) | (1u << 23u);
  }
  return (sign << 31u) | mantissa;
}

fn parseAsDouble(words: vec2<u32>) -> vec2<u32> {
  var d = words;
  if (LE) {
    d = d.yx;
  }

  let sign = (d.x >> 31u) & 1u;
  let exponentBits = (d.x >> 20u) & 0x7ffu;
  let exponent = i32(exponentBits) - 1023;
  let fractionHigh = d.x & 0xfffffu;
  let fractionLow = d.y;

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return vec2<u32>((sign << 31u) | F32_INF, F32_NAN);
    }
    return vec2<u32>(F32_NAN);
  }

  if (exponentBits == 0u) {
    return vec2<u32>(sign << 31u);
  }

  if (exponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highSignificand = 0x800000u | (fractionHigh << 3u) | (fractionLow >> 29u);
  let lowSignificand = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    let highPart = makeFloat(sign, exponent - 23, highSignificand);
    let lowPart = makeFloat(sign, exponent - 52, lowSignificand);
    return vec2<u32>(highPart, lowPart);
  }

  let roundUp = lowSignificand > 0x10000000u ||
    (lowSignificand == 0x10000000u && (highSignificand & 1u) == 1u);

  var roundedSignificand = highSignificand + select(0u, 1u, roundUp);
  var highExponent = exponent;
  if (roundedSignificand == 0x1000000u) {
    roundedSignificand = 0x800000u;
    highExponent += 1;
  }

  if (highExponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highPart = makeFloatImmediate(sign, highExponent, roundedSignificand);

  var remainder = i32(lowSignificand);
  var lowSign = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    lowSign = 1u - sign;
    remainder = -remainder;
  }

  let lowPart = makeFloat(lowSign, exponent - 52, u32(remainder));
  return vec2<u32>(highPart, lowPart);
}

fn fround(x: array<u32, {X_LEN}>) -> array<f32, {RESULT_LEN}> {
  var result: array<f32, {RESULT_LEN}>;
  let n = {X_LEN}u / 2u;
  for (var i = 0u; i < n; i = i + 1u) {
    let parts = parseAsDouble(vec2<u32>(x[i * 2u], x[i * 2u + 1u]));
    result[i] = bitcast<f32>(parts.x);
    result[i + n] = bitcast<f32>(parts.y);
  }
  return result;
}
`,he=({inputs:e,output:t,target:r})=>(x({module:{name:"fround",source:$e},inputs:e,output:t,operationType:"uint32",outputBuffer:r}),{success:!0});l();var ye=async({inputs:e,output:t,target:r})=>{let{ids:n,sourceValues:o}=e,a=d(n.type),s=[];n.isConstant||s.push({name:"ids",input:n,index:s.length}),o.isConstant||s.push({name:"sourceValues",input:o,index:s.length});let f=_(Math.ceil(t.length/$),r.device.limits.maxComputeWorkgroupsPerDimension),i=`
${s.map(({name:h,input:w,index:T})=>b(h,w,T)).join(`
`)}
${we(n,a)}
${R(o,t.type)}
${L(t,s.length)}
${C(t)}
${j(t.type,t.size)}
${Ee(n.type,t.type,t.size,o.length)}

@compute @workgroup_size(${$}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${I(f,$)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let idsValue = read_ids(rowIndex);
  let result = gather(idsValue);
  write_result(rowIndex, result);
}
`,u=new E(r.device,{source:i,shaderLayout:{bindings:[...s.map(({name:h,index:w})=>({name:h,type:"storage",group:0,location:w})),{name:"result",type:"storage",group:0,location:s.length}]}}),c={};n.isConstant||(c.ids=n.buffer),o.isConstant||(c.sourceValues=o.buffer),c.result=r,u.setBindings(c);let p=r.device.beginComputePass({});return u.dispatch(p,f.x,f.y,f.z),p.end(),r.device.submit(),u.destroy(),{success:!0}};function we(e,t){if(e.isConstant){let o=e.value;if(!o)throw new Error(`Constant input ${e} is missing CPU values`);return`fn read_ids(_rowIndex: u32) -> ${t} {
  return ${v(t,o[0]??0)};
}`}let r=e.stride/e.ValueType.BYTES_PER_ELEMENT,n=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn read_ids(rowIndex: u32) -> ${t} {
  let rowOffset = ${n}u + rowIndex * ${r}u;
  return ids[rowOffset];
}`}function Ee(e,t,r,n){let o=d(e),a=d(t);return`fn gather(idsValue: ${o}) -> array<${a}, ${r}> {
  let sourceIndex = ${o==="u32"?"i32(idsValue)":o==="i32"?"idsValue":"i32(idsValue)"};
  if (sourceIndex < 0 || sourceIndex >= ${n}) {
    return zero_result();
  }
  return read_source_values(u32(sourceIndex));
}`}l();var _e=async({inputs:e,output:t,target:r})=>{let{segments:n}=e,o=n.isConstant?[]:[{name:"segments",input:n,index:0}],a=_(Math.ceil(t.length/$),r.device.limits.maxComputeWorkgroupsPerDimension),s=`
${o.map(({name:c,input:p,index:h})=>b(c,p,h)).join(`
`)}
${U("segments",n,"uint32")}
${L(t,o.length)}
${C(t)}
${Ie(n.length)}

@compute @workgroup_size(${$}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${I(a,$)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let result = segmented_map(rowIndex);
  write_result(rowIndex, result);
}
`,f=new E(r.device,{source:s,shaderLayout:{bindings:[...o.map(({name:c,index:p})=>({name:c,type:"storage",group:0,location:p})),{name:"result",type:"storage",group:0,location:o.length}]}}),i=Object.fromEntries(o.map(({name:c,input:p})=>[c,p.buffer]));i.result=r,f.setBindings(i);let u=r.device.beginComputePass({});return f.dispatch(u,a.x,a.y,a.z),u.end(),r.device.submit(),f.destroy(),{success:!0}};function Ie(e){return`fn segmented_map(vertexIndex: u32) -> array<u32, 2> {
  var low = 0i;
  var high = ${e}i;
  while (low < high) {
    let mid = low + (high - low) / 2i;
    let midStart = read_segments(u32(mid))[0];
    if (midStart <= vertexIndex) {
      low = mid + 1i;
    } else {
      high = mid;
    }
  }

  let segmentIndex = u32(max(low - 1i, 0i));
  let segmentStart = read_segments(segmentIndex)[0];
  return array<u32, 2>(segmentIndex, vertexIndex - segmentStart);
}`}l();var ve=({inputs:e,output:t,target:r})=>{let n=e.map((i,u)=>[`x${u}`,i]);Pe(r.device.limits,n);let o=n.map(([i,u])=>`${i}: array<{TYPE}, ${u.size}>`).join(", "),a=0,s=n.map(([i,u])=>{let c=Array.from({length:u.size},(p,h)=>`  out[${a+h}] = ${i}[${h}];`).join(`
`);return a+=u.size,c}).join(`
`),f=`fn interleave(${o}) -> array<{TYPE}, {RESULT_LEN}> {
  var out: array<{TYPE}, {RESULT_LEN}>;
${s}
  return out;
}
`;return x({module:{name:"interleave",source:f},inputs:e,output:t,outputBuffer:r}),{success:!0}};function Pe(e,t){let n=t.filter(([,o])=>!o.isConstant).length+1;if(n>e.maxStorageBuffersPerShaderStage)throw new Error(`interleave() requires ${n} storage buffers, exceeding device limit ${e.maxStorageBuffersPerShaderStage}`);if(n>e.maxBindingsPerBindGroup)throw new Error(`interleave() requires ${n} bindings, exceeding bind group limit ${e.maxBindingsPerBindGroup}`)}l();var Te=`fn row_length(x: array<{TYPE}, {X_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(x[i]);
  }
  return array<f32, 1>(sqrt(sum));
}
`,Se=({inputs:e,output:t,target:r})=>(x({module:{name:"row_length",source:Te},inputs:e,output:t,operationType:"float32",outputBuffer:r}),{success:!0});l();var be=async({inputs:e,output:t,target:r})=>{let n=P(t.type);return x({module:{name:"select",source:`// inline expression select
`},inputs:e,output:t,operationType:t.type,outputBuffer:r,expression:o=>{let a=N("condition",e.condition,o,n),s=N("whenTrue",e.whenTrue,o,n);return`select(${N("whenFalse",e.whenFalse,o,n)}, ${s}, ${a} != ${n})`}}),{success:!0}};function N(e,t,r,n){return r<t.size?`${e}[${r}]`:t.size===1?`${e}[0]`:n}l();var W=64,Le=({inputs:e,output:t,target:r})=>{let n=_(Math.ceil(t.length/W),r.device.limits.maxComputeWorkgroupsPerDimension),o=`@group(0) @binding(0) var<storage, read_write> result: array<i32>;

@compute @workgroup_size(${W}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${I(n,W)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let rowOffset = ${t.offset/t.ValueType.BYTES_PER_ELEMENT}u + rowIndex * ${t.stride/t.ValueType.BYTES_PER_ELEMENT}u;
  result[rowOffset] = ${e.start} + i32(rowIndex) * ${e.step};
}
`,a=new E(r.device,{source:o,shaderLayout:{bindings:[{name:"result",type:"storage",group:0,location:0}]}});a.setBindings({result:r});let s=r.device.beginComputePass({});return a.dispatch(s,n.x,n.y,n.z),s.end(),r.device.submit(),a.destroy(),{success:!0}};l();var Ce=({inputs:e,output:t,target:r})=>{let{columns:n}=e;return x({module:{name:"swizzle",source:"// swizzle expression handled inline"},expression:o=>`x[${n[o]}]`,inputs:{x:e.x},output:t,outputBuffer:r}),{success:!0}};export{ae as a,ce as b,fe as c,de as d,he as e,ye as f,_e as g,ve as h,Se as i,be as j,Le as k,Ce as l};
